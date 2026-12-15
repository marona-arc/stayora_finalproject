/* =====================================================================
   Stayora - data.js  (Phase 2)
   ---------------------------------------------------------------------
   In Phase 1 this file held the twelve properties as a JavaScript array.
   In Phase 2 the data lives in MongoDB and comes from our Express API
   with fetch(). This file now has two global objects:

     StayoraAPI   small fetch() wrapper for every API route
     StayoraData  the data of the current page, loaded from the API.
                  It keeps the SAME shape as in Phase 1
                  (StayoraData.properties, .countries, .reviews,
                  .getProperty(id) ...), so the page scripts did not
                  need to be rewritten. Only the start of each page
                  changed: StayoraData.onReady(...) instead of
                  DOMContentLoaded, because the data now arrives later.

   MongoDB calls the id "_id". normalizeStay() copies it to "id", so
   every page keeps using property.id (which now holds the real _id).
   ===================================================================== */

const StayoraAPI = (function () {
  /* Where is the back-end?
     - Page opened through the Express server (http://localhost:8081):
       same address, so we use relative URLs ("/api/stays").
     - Page opened with VS Code Live Server (port 5500) or from disk
       (file://): the API is on http://localhost:8081. */
  const BACKEND = "http://localhost:8081";
  const liveServer = location.port === "5500" || location.port === "5501";
  const BASE = (location.protocol === "file:" || liveServer) ? BACKEND : "";

  /* One fetch() helper for every request.
     It always returns the parsed JSON, or throws an Error whose message
     is the "error" text sent by the server (and error.status = code). */
  async function request(method, path, body) {
    const options = { method: method, headers: { Accept: "application/json" } };
    if (body !== undefined) {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(body);
    }
    let response;
    try {
      response = await fetch(BASE + path, options);
    } catch (networkError) {
      const error = new Error("Cannot reach the Stayora server. Start it with \"npm run dev\" in the backend folder, then reload the page.");
      error.status = 0;
      throw error;
    }
    let data = null;
    try { data = await response.json(); } catch (e) { data = null; }
    if (!response.ok) {
      const error = new Error((data && data.error) || ("Request failed (" + response.status + ")."));
      error.status = response.status;
      error.details = data && data.details;
      throw error;
    }
    return data;
  }

  function query(params) {
    const text = new URLSearchParams(params || {}).toString();
    return text ? "?" + text : "";
  }

  return {
    request: request,
    // MAIN collection: stays
    listStays: function (params) { return request("GET", "/api/stays" + query(params)); },
    getStay: function (id) { return request("GET", "/api/stays/" + encodeURIComponent(id)); },
    createStay: function (stay) { return request("POST", "/api/stays", stay); },
    updateStay: function (id, changes) { return request("PUT", "/api/stays/" + encodeURIComponent(id), changes); },
    deleteStay: function (id) { return request("DELETE", "/api/stays/" + encodeURIComponent(id)); },
    // SECOND collection: reviews written by visitors
    listReviews: function (params) { return request("GET", "/api/reviews" + query(params)); },
    createReview: function (review) { return request("POST", "/api/reviews", review); },
    updateReview: function (id, changes) { return request("PUT", "/api/reviews/" + encodeURIComponent(id), changes); },
    // Read-only helpers
    listDestinations: function () { return request("GET", "/api/destinations"); },
    meta: function () { return request("GET", "/api/meta"); }
  };
})();

const StayoraData = (function () {
  /* Build an image URL. Seeded stays store an Unsplash photo id, and we
     ask Unsplash for the exact size we need ("fit=crop" + w + h).
     A stay added on the Manage page may store a full https:// URL,
     which is used as it is. */
  function photo(id, width, height) {
    if (!id) return "assets/images/fallback.svg";
    if (/^(https?:|data:|assets\/)/.test(id)) return id;
    return "https://images.unsplash.com/photo-" + id +
      "?auto=format&fit=crop&w=" + width + "&h=" + height + "&q=70";
  }

  /* These arrays are filled by load(). They are never replaced, only
     emptied and refilled, so every script that holds them sees the data. */
  const countries = [];
  const properties = [];
  const reviews = [];
  const amenityList = [];
  const propertyTypes = [];
  const demoUsdRates = {};   // fixed DEMO values from the destinations collection

  /* ---------- From API documents to the Phase 1 shape ---------- */

  function normalizeStay(doc) {
    const stay = Object.assign({}, doc);
    stay.id = doc._id;
    stay.amenities = doc.amenities || [];
    stay.blockedDates = doc.blockedDates || [];
    stay.gallery = (doc.gallery || []).map(function (g) { return { id: g.photo, alt: g.alt }; });
    stay.rooms = (doc.rooms || []).map(function (room) {
      return Object.assign({}, room, { id: room._id, amenities: room.amenities || [] });
    });
    return stay;
  }

  function normalizeReview(doc) {
    return {
      id: doc._id, propertyId: String(doc.stay), author: doc.author, rating: doc.rating,
      comment: doc.comment, date: doc.date, userId: doc.userId || "", edited: Boolean(doc.edited)
    };
  }

  function normalizeDestination(doc) {
    return {
      id: doc.slug, name: doc.name, region: doc.region, currency: doc.currency,
      timeZone: doc.timeZone, usdRate: doc.usdRate, cities: doc.cities || [],
      image: doc.image, imageAlt: doc.imageAlt, description: doc.description
    };
  }

  function refill(target, items) {
    target.length = 0;
    items.forEach(function (item) { target.push(item); });
  }

  /* ---------- Loading ---------- */

  let loading = null;

  /* Load everything the shared components need, in parallel.
     Called once per page (the promise is reused). */
  function load() {
    if (loading) return loading;
    loading = Promise.all([
      StayoraAPI.listDestinations(),
      StayoraAPI.listStays({ sort: "oldest" }), // same order as Phase 1 (stay-01 ... stay-12, then new ones)
      StayoraAPI.listReviews(),
      StayoraAPI.meta()
    ]).then(function (answers) {
      refill(countries, answers[0].results.map(normalizeDestination));
      refill(properties, answers[1].results.map(normalizeStay));
      refill(reviews, answers[2].results.map(normalizeReview));
      refill(propertyTypes, answers[3].types);
      refill(amenityList, answers[3].amenities);
      Object.keys(demoUsdRates).forEach(function (k) { delete demoUsdRates[k]; });
      countries.forEach(function (c) { demoUsdRates[c.currency] = c.usdRate; });
      return StayoraData;
    }).catch(function (error) {
      loading = null; // allow "Try again"
      throw error;
    });
    return loading;
  }

  /* ---------- Small status box (loading / error) ----------
     It is fixed to the corner of the screen, so it never moves the
     page layout (the homepage must keep its exact Figma positions). */
  let statusBox = null;

  function showStatus(message, type, retry) {
    if (!statusBox) {
      statusBox = document.createElement("div");
      statusBox.setAttribute("role", "status");
      statusBox.setAttribute("aria-live", "polite");
      document.body.appendChild(statusBox);
    }
    statusBox.className = "api-status api-status--" + type;
    statusBox.textContent = "";
    const text = document.createElement("span");
    text.textContent = message;
    statusBox.appendChild(text);
    if (retry) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "api-status__retry";
      button.textContent = "Try again";
      button.addEventListener("click", retry);
      statusBox.appendChild(button);
    }
    statusBox.hidden = false;
  }

  function hideStatus() {
    if (statusBox) statusBox.hidden = true;
  }

  /* Run a page's code when BOTH the HTML and the API data are ready.
     While waiting, a "Loading..." box is shown; if the server cannot be
     reached, an error box with a "Try again" button is shown instead,
     and onError (optional) lets the page show its own message. */
  function onReady(callback, onError) {
    let started = false;
    function start() {
      const timer = window.setTimeout(function () { showStatus("Loading stays from the server…", "loading"); }, 250);
      load().then(function () {
        window.clearTimeout(timer);
        hideStatus();
        if (started) return;
        started = true;
        callback(StayoraData);
      }).catch(function (error) {
        window.clearTimeout(timer);
        console.error("Stayora API:", error.message);
        showStatus(error.message, "error", function () { hideStatus(); start(); });
        if (onError) onError(error);
      });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  /* ---------- Look-ups and local updates ---------- */

  function getProperty(id) {
    return properties.find(function (p) { return p.id === id; });
  }

  function getCountry(name) {
    return countries.find(function (c) { return c.name === name || c.id === name; });
  }

  /* Keep the local copy in step after a successful POST / PUT / DELETE. */
  function upsertProperty(doc) {
    const stay = normalizeStay(doc);
    const index = properties.findIndex(function (p) { return p.id === stay.id; });
    if (index === -1) properties.unshift(stay); else properties[index] = stay;
    return stay;
  }

  function removeProperty(id) {
    const index = properties.findIndex(function (p) { return p.id === id; });
    if (index !== -1) properties.splice(index, 1);
    for (let i = reviews.length - 1; i >= 0; i--) {
      if (reviews[i].propertyId === id) reviews.splice(i, 1);
    }
  }

  function upsertReview(doc) {
    const review = normalizeReview(doc);
    const index = reviews.findIndex(function (r) { return r.id === review.id; });
    if (index === -1) reviews.unshift(review); else reviews[index] = review;
    return review;
  }

  return {
    photo: photo,
    countries: countries,
    properties: properties,
    reviews: reviews,
    amenityList: amenityList,
    propertyTypes: propertyTypes,
    demoUsdRates: demoUsdRates,
    getProperty: getProperty,
    getCountry: getCountry,
    load: load,
    onReady: onReady,
    normalizeStay: normalizeStay,
    upsertProperty: upsertProperty,
    removeProperty: removeProperty,
    upsertReview: upsertReview,
    showStatus: showStatus,
    hideStatus: hideStatus
  };
})();
