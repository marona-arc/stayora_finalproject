/* =====================================================================
   Stayora - home.js
   Behaviour of the homepage (index.html):
     1. "Book Now" search dialog -> explore.html with the search values
     2. FAQ accordion
     3. Testimonials carousel (arrows + dots)
     4. Destination slider (previous / next / open destination)
     5. Share button in the footer

   Phase 2: the testimonial cards (reviews + stays), the destination
   slider (destinations) and the search suggestions come from the API
   (MongoDB). The parts that need no data start straight away, so the
   dialog, FAQ and social buttons work even while the data is loading.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initSearchDialog();
  initFaq();
  initSocialButtons();
});

StayoraData.onReady(function () {
  fillSearchSuggestions();
  initTestimonials();
  initDestinationSlider();
});

/* ---------- 1. Search dialog ---------- */
function initSearchDialog() {
  const dialog = document.getElementById("search-dialog");
  const openButton = document.getElementById("open-search");
  const closeButton = document.getElementById("close-search");
  const form = document.getElementById("search-form");
  const checkIn = document.getElementById("search-checkin");
  const checkOut = document.getElementById("search-checkout");

  // Dates cannot be in the past.
  const today = DateUtils.todayString();
  checkIn.min = today;
  checkOut.min = DateUtils.addDays(today, 1);
  checkIn.addEventListener("change", function () {
    if (DateUtils.isValidDate(checkIn.value)) checkOut.min = DateUtils.addDays(checkIn.value, 1);
  });

  openButton.addEventListener("click", function () {
    dialog.showModal();
    document.getElementById("search-destination").focus();
  });
  closeButton.addEventListener("click", function () { dialog.close(); });
  // Clicking the dark backdrop closes the dialog too.
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    UI.clearErrors(form);
    const adults = document.getElementById("search-adults");
    const children = document.getElementById("search-children");
    let valid = true;

    // Dates are optional, but if one is given both must be valid.
    if (checkIn.value || checkOut.value) {
      if (!DateUtils.isValidDate(checkIn.value)) {
        UI.setFieldError(checkIn, "Choose a check-in date."); valid = false;
      } else if (checkIn.value < today) {
        UI.setFieldError(checkIn, "Check-in cannot be in the past."); valid = false;
      }
      if (!DateUtils.isValidDate(checkOut.value)) {
        UI.setFieldError(checkOut, "Choose a check-out date."); valid = false;
      } else if (DateUtils.isValidDate(checkIn.value) && checkOut.value <= checkIn.value) {
        UI.setFieldError(checkOut, "Check-out must be at least one night after check-in."); valid = false;
      }
    }
    const adultCount = Number(adults.value);
    const childCount = Number(children.value);
    if (!Number.isInteger(adultCount) || adultCount < 1 || adultCount > 10) {
      UI.setFieldError(adults, "At least 1 adult (maximum 10)."); valid = false;
    }
    if (!Number.isInteger(childCount) || childCount < 0 || childCount > 10) {
      UI.setFieldError(children, "Enter 0 to 10 children."); valid = false;
    }
    if (!valid) return;

    // Keep the search in the URL so Explore (and the back button) can read it.
    const params = new URLSearchParams();
    const query = document.getElementById("search-destination").value.trim();
    if (query) params.set("q", query);
    if (checkIn.value) params.set("checkIn", checkIn.value);
    if (checkOut.value) params.set("checkOut", checkOut.value);
    params.set("adults", adultCount);
    params.set("children", childCount);
    window.location.href = "explore.html?" + params.toString();
  });
}

/* Suggestions: countries, cities and property names from the API. */
function fillSearchSuggestions() {
  const suggestions = new Set();
  StayoraData.countries.forEach(function (c) {
    suggestions.add(c.name);
    c.cities.forEach(function (city) { suggestions.add(city); });
  });
  StayoraData.properties.forEach(function (p) { suggestions.add(p.name); });
  const list = document.getElementById("search-suggestions");
  suggestions.forEach(function (value) { list.appendChild(UI.el("option", { value: value })); });
}

/* ---------- 2. FAQ accordion ---------- */
function initFaq() {
  document.querySelectorAll(".h-faq__q button").forEach(function (button) {
    button.addEventListener("click", function () {
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      answer.hidden = open;
    });
  });
}

/* ---------- 3. Testimonials ---------- */

/* A round avatar with the reviewer's initials, drawn as an SVG image.
   (We do not use photos of real people for fictional reviewers.) */
function initialsAvatar(name, colorIndex) {
  const colors = ["#C79A4B", "#6E8B74", "#7B6FA8", "#C46A5A", "#4F7EA8", "#8C7A5B", "#5D9C9C", "#B0687F"];
  const initials = name.split(" ").map(function (part) { return part.charAt(0); }).join("").slice(0, 2).toUpperCase();
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150">' +
    '<rect width="150" height="150" fill="' + colors[colorIndex % colors.length] + '"/>' +
    '<text x="75" y="92" font-family="Georgia, serif" font-size="52" fill="#FFFFFF" text-anchor="middle">' + initials + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* "6 months ago" style text from a YYYY-MM-DD date. */
function timeAgo(dateValue) {
  const days = DateUtils.dayNumber(DateUtils.todayString()) - DateUtils.dayNumber(dateValue);
  if (days < 1) return "today";
  if (days < 30) return days + (days === 1 ? " day ago" : " days ago");
  const months = Math.round(days / 30);
  if (months < 12) return months + (months === 1 ? " month ago" : " months ago");
  const years = Math.round(months / 12);
  return years + (years === 1 ? " year ago" : " years ago");
}

function initTestimonials() {
  const track = document.getElementById("testimonial-track");
  const dotsBox = document.getElementById("testimonial-dots");
  // Figma star: the glyph fills its 15.4px box, so the viewBox is cropped to the shape.
  const HOME_STAR = '<svg viewBox="2.8 2.3 18.4 18.4" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3 6.3 20.3l1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
  // Eight five-star reviews from the demo data (one per property, short ones).
  const picked = [];
  StayoraData.properties.forEach(function (property) {
    const review = StayoraData.reviews.find(function (r) {
      return r.propertyId === property.id && r.rating === 5 && r.comment.length <= 105;
    });
    if (review && picked.length < 8) picked.push({ review: review, property: property });
  });
  const pageCount = Math.ceil(picked.length / 2);
  if (pageCount === 0) return; // no reviews in the database: keep the section empty
  // The Figma design shows the third page as active (pill in third position).
  let current = Math.min(2, pageCount - 1);

  // Google "G" logo shown on every review card in the Figma design.
  const badgeIcon = '<svg viewBox="0 0 48 48" aria-hidden="true">' +
    '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
    '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
    '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
    '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
    '</svg>';

  function renderPage() {
    track.innerHTML = "";
    picked.slice(current * 2, current * 2 + 2).forEach(function (item, index) {
      const starsBox = UI.el("span", { className: "h-tcard__stars", role: "img", "aria-label": item.review.rating + " out of 5 stars" });
      for (let i = 0; i < 5; i++) starsBox.appendChild(UI.el("span", { html: HOME_STAR }));
      track.appendChild(UI.el("article", { className: "h-tcard" }, [
        UI.el("img", { className: "h-tcard__avatar", src: initialsAvatar(item.review.author, current * 2 + index), alt: "", width: "74", height: "74" }),
        UI.el("h3", { className: "h-tcard__name", text: item.review.author }),
        UI.el("p", { className: "h-tcard__meta" }, [
          "Stayed in " + item.property.city,
          UI.el("strong", { text: item.property.type })
        ]),
        starsBox,
        UI.el("p", { className: "h-tcard__time", text: timeAgo(item.review.date) }),
        UI.el("p", { className: "h-tcard__quote", text: item.review.comment }),
        UI.el("a", { className: "h-tcard__badge", href: "details.html?id=" + item.property.id + "#reviews",
          "aria-label": "Read reviews of " + item.property.name, html: badgeIcon })
      ]));
    });
    dotsBox.querySelectorAll(".h-dot").forEach(function (dot, index) {
      dot.setAttribute("aria-current", String(index === current));
    });
  }

  for (let i = 0; i < pageCount; i++) {
    dotsBox.appendChild(UI.el("button", {
      type: "button", className: "h-dot", "aria-label": "Show testimonials page " + (i + 1),
      onclick: function () { current = i; renderPage(); }
    }));
  }
  document.getElementById("testimonial-prev").addEventListener("click", function () {
    current = (current - 1 + pageCount) % pageCount; renderPage();
  });
  document.getElementById("testimonial-next").addEventListener("click", function () {
    current = (current + 1) % pageCount; renderPage();
  });
  renderPage();
}

/* ---------- 4. Destination slider ---------- */
function initDestinationSlider() {
  const countries = StayoraData.countries;
  if (countries.length === 0) return; // keep the design's placeholder images
  let index = Math.min(1, countries.length - 1); // France in the centre, like the Figma composition (indicator at x = 304)
  const mainLink = document.getElementById("slider-main");
  const mainImg = document.getElementById("slider-main-img");
  const prevImg = document.getElementById("slider-prev-img");
  const nextImg = document.getElementById("slider-next-img");
  const name = document.getElementById("slider-name");
  const indicator = document.getElementById("slider-indicator");
  const prevButton = document.getElementById("slider-prev");
  const nextButton = document.getElementById("slider-next");

  function at(offset) {
    return countries[(index + offset + countries.length) % countries.length];
  }

  function render() {
    const country = at(0);
    mainImg.src = StayoraData.photo(country.image, 663, 467);
    mainImg.alt = country.imageAlt;
    mainImg.removeAttribute("data-fallback-used");
    prevImg.src = StayoraData.photo(at(-1).image, 451, 317);
    prevImg.removeAttribute("data-fallback-used");
    nextImg.src = StayoraData.photo(at(1).image, 663, 467);
    nextImg.removeAttribute("data-fallback-used");
    // The name is shown in lower case with a capital first letter (Figma style), so the UAE is shown as "Emirates".
    name.textContent = country.id === "uae" ? "Emirates" : country.name;
    mainLink.href = "explore.html?country=" + encodeURIComponent(country.name);
    mainLink.setAttribute("aria-label", "Explore stays in " + country.name);
    prevButton.setAttribute("aria-label", "Previous destination: " + at(-1).name);
    nextButton.setAttribute("aria-label", "Next destination: " + at(1).name);
    // Indicator positions along the line: 88, 304, 520 ... (216 px apart)
    indicator.style.left = (88 + index * 216) + "px";
  }

  prevButton.addEventListener("click", function () { index = (index - 1 + countries.length) % countries.length; render(); });
  nextButton.addEventListener("click", function () { index = (index + 1) % countries.length; render(); });
  render();
}

/* ---------- 5. Social buttons (LinkedIn, Instagram, Facebook as in Figma) ---------- */
/* Stayora is a student demo, so it has no real social media accounts.
   The buttons say so instead of linking to someone else's page. */
function initSocialButtons() {
  document.querySelectorAll("[data-social]").forEach(function (button) {
    button.addEventListener("click", function () {
      UI.toast("Stayora is a student demo project and has no " + button.dataset.social + " page.", "info");
    });
  });
}
