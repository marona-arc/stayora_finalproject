// server.js - Stayora Phase 2 back-end
// Express + MongoDB (Mongoose). Every add, edit and delete is saved in
// MongoDB, so the data stays after the server is restarted.
//
// Collections:
//   stays         MAIN collection: the properties the site shows
//   reviews       SECOND collection: reviews written by visitors
//   destinations  the countries (used by the slider, filters and forms)
//
// The same server also serves the front-end (../frontend), so the whole
// site opens at http://localhost:8081 with no CORS problems.

require("dotenv").config();               // reads the .env file into process.env
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Stay = require("./models/Stay");
const Review = require("./models/Review");
const Destination = require("./models/Destination");

// Use 127.0.0.1, not localhost (see README: ECONNREFUSED ::1:27017)
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/stayoraDB";
const PORT = Number(process.env.PORT) || 8081;
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");

const app = express();
app.use(cors());                          // lets Live Server (port 5500) call the API too
app.use(express.json({ limit: "100kb" })); // reads JSON bodies into req.body

// Small log line for every API request: "GET /api/stays?country=Egypt 200 12ms"
app.use("/api", function (req, res, next) {
  const started = Date.now();
  res.on("finish", function () {
    console.log(req.method, req.originalUrl, res.statusCode, (Date.now() - started) + "ms");
  });
  next();
});

/* ===================================================================
   Helpers
   =================================================================== */

// Turn a Mongoose ValidationError into { error, details: { field: message } }
function validationResponse(res, err) {
  const details = {};
  Object.keys(err.errors || {}).forEach(function (field) {
    details[field] = err.errors[field].message;
  });
  const messages = Object.values(details);
  return res.status(400).json({
    error: messages.length ? "Invalid data: " + messages.join(" ") : err.message,
    details: details
  });
}

// One place for the errors that can happen in every route.
function handleError(res, err) {
  if (err.name === "ValidationError") return validationResponse(res, err);
  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid value for " + err.path + ": " + JSON.stringify(err.value) });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: "Duplicate value: " + JSON.stringify(err.keyValue) });
  }
  console.error(err);
  res.status(500).json({ error: "Database error: " + err.message });
}

function isEmptyBody(body) {
  return !body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length === 0;
}

// Only these fields can be sent by a client for a stay
// (_id, createdAt and updatedAt are always controlled by MongoDB).
const STAY_FIELDS = [
  "code", "name", "type", "country", "city", "area", "address", "coordinates",
  "currency", "priceFrom", "popularity", "featured", "maxGuests", "checkInTime",
  "checkOutTime", "timeZone", "taxRate", "serviceFeeRate", "cancellationPolicy",
  "shortDescription", "description", "amenities", "image", "imageAlt", "gallery",
  "blockedDates", "rooms"
];

function pickStayFields(body) {
  const data = {};
  STAY_FIELDS.forEach(function (field) {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

// If the country is one of our destinations, fill in its currency and
// time zone when the client did not send them.
async function addCountryDefaults(data) {
  if (!data.country) return;
  const destination = await Destination.findOne({ name: data.country });
  if (!destination) return;
  if (!data.currency) data.currency = destination.currency;
  if (!data.timeZone) data.timeZone = destination.timeZone;
}

// The country must be one of our destinations, and the city one of its cities.
// Returns an error message, or null when everything is fine.
async function checkCountryAndCity(country, city) {
  const destination = await Destination.findOne({ name: country });
  if (!destination) {
    const names = (await Destination.find({}, { name: 1 }).sort({ order: 1 })).map(function (d) { return d.name; });
    return "country must be one of: " + names.join(", ");
  }
  if (city && destination.cities.indexOf(city) === -1) {
    return "city must be one of the cities of " + country + ": " + destination.cities.join(", ");
  }
  return null;
}

// A short reference code for a new stay: stay-13, stay-14, ...
async function nextStayCode() {
  const stays = await Stay.find({ code: /^stay-\d+$/ }, { code: 1 });
  const highest = stays.reduce(function (max, s) {
    return Math.max(max, Number(s.code.slice(5)));
  }, 0);
  return "stay-" + String(highest + 1).padStart(2, "0");
}

function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ===================================================================
   MAIN COLLECTION: /api/stays
   =================================================================== */

// ===== READ: GET all stays, with filters =====
// ?country=Egypt  ?city=Paris  ?type=Villa  ?featured=true  ?amenity=Spa
// ?minPrice=100 ?maxPrice=900 (local currency)  ?guests=4  ?q=bay
// ?sort=newest|oldest|name|price|popular  ?limit=3
app.get("/api/stays", async function (req, res) {
  try {
    const query = req.query;
    const filter = {};                                   // {} = no filter = all stays

    if (query.country) filter.country = query.country;
    if (query.city) filter.city = query.city;
    if (query.type) {
      if (Stay.STAY_TYPES.indexOf(query.type) === -1) {
        return res.status(400).json({ error: "type must be one of: " + Stay.STAY_TYPES.join(", ") });
      }
      filter.type = query.type;
    }
    if (query.featured !== undefined) {
      if (query.featured !== "true" && query.featured !== "false") {
        return res.status(400).json({ error: "featured must be true or false" });
      }
      filter.featured = query.featured === "true";
    }
    if (query.amenity) filter.amenities = query.amenity;
    if (query.minPrice || query.maxPrice) {
      filter.priceFrom = {};
      if (query.minPrice) {
        if (isNaN(Number(query.minPrice))) return res.status(400).json({ error: "minPrice must be a number" });
        filter.priceFrom.$gte = Number(query.minPrice);
      }
      if (query.maxPrice) {
        if (isNaN(Number(query.maxPrice))) return res.status(400).json({ error: "maxPrice must be a number" });
        filter.priceFrom.$lte = Number(query.maxPrice);
      }
    }
    if (query.guests) {
      if (!(Number(query.guests) >= 1)) return res.status(400).json({ error: "guests must be a number from 1" });
      filter.maxGuests = { $gte: Number(query.guests) };
    }
    if (query.q) {
      const words = new RegExp(escapeRegex(query.q.trim()), "i"); // case-insensitive search
      filter.$or = [{ name: words }, { city: words }, { country: words }, { area: words }];
    }

    const sorts = {
      newest: { _id: -1 }, oldest: { _id: 1 }, name: { name: 1 }, price: { priceFrom: 1 }, popular: { popularity: -1 }
    };
    const sort = sorts[query.sort || "newest"];
    if (!sort) return res.status(400).json({ error: "sort must be one of: " + Object.keys(sorts).join(", ") });

    const limit = query.limit === undefined ? 0 : Number(query.limit); // 0 = no limit
    if (!Number.isInteger(limit) || limit < 0) return res.status(400).json({ error: "limit must be a whole number" });

    const stays = await Stay.find(filter).sort(sort).limit(limit);
    res.json({ count: stays.length, results: stays });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== READ: GET one stay by _id =====
app.get("/api/stays/:id", async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid stay id: " + req.params.id });
    }
    const stay = await Stay.findById(req.params.id);
    if (!stay) return res.status(404).json({ error: "Stay not found" });
    res.json({ result: stay });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== CREATE: POST a new stay =====
app.post("/api/stays", async function (req, res) {
  try {
    if (isEmptyBody(req.body)) {
      return res.status(400).json({ error: "Send the stay as a JSON body (Content-Type: application/json)." });
    }
    const data = pickStayFields(req.body);
    // Clear message for the most important missing fields (Mongoose checks the rest).
    const required = ["name", "type", "country", "city", "priceFrom", "maxGuests", "shortDescription", "description", "image"];
    const missing = required.filter(function (f) { return data[f] === undefined || data[f] === null || data[f] === ""; });
    if (missing.length) {
      return res.status(400).json({ error: "Missing required fields: " + missing.join(", "), missing: missing });
    }
    const placeError = await checkCountryAndCity(data.country, data.city);
    if (placeError) return res.status(400).json({ error: placeError });
    await addCountryDefaults(data);
    if (!data.code) data.code = await nextStayCode();

    const stay = await Stay.create(data);      // checks the schema, then saves
    res.status(201).json({ message: "Stay added", result: stay });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== UPDATE: PUT (change) an existing stay =====
// Only the fields that are sent are changed.
app.put("/api/stays/:id", async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid stay id: " + req.params.id });
    }
    if (isEmptyBody(req.body)) {
      return res.status(400).json({ error: "Send at least one field to change." });
    }
    const changes = pickStayFields(req.body);
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: "None of the fields sent can be changed." });
    }
    const stay = await Stay.findById(req.params.id);
    if (!stay) return res.status(404).json({ error: "Stay not found" });

    if (changes.country !== undefined || changes.city !== undefined) {
      const placeError = await checkCountryAndCity(
        changes.country !== undefined ? changes.country : stay.country,
        changes.city !== undefined ? changes.city : stay.city
      );
      if (placeError) return res.status(400).json({ error: placeError });
    }
    if (changes.country && changes.country !== stay.country) {
      // A new country brings its own currency and time zone, unless they were sent.
      await addCountryDefaults(changes);
    }
    stay.set(changes);
    await stay.save();                         // runs all schema validators
    res.json({ message: "Stay updated", result: stay });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== DELETE: remove one stay (and its reviews) =====
app.delete("/api/stays/:id", async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid stay id: " + req.params.id });
    }
    const deleted = await Stay.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Stay not found" });
    const reviews = await Review.deleteMany({ stay: deleted._id });
    res.json({ message: "Stay deleted", result: deleted, deletedReviews: reviews.deletedCount });
  } catch (err) {
    handleError(res, err);
  }
});

/* ===================================================================
   SECOND COLLECTION: /api/reviews (created by visitors)
   =================================================================== */

// ===== READ: GET all reviews  ?stay=<stay _id>  ?rating=5 =====
app.get("/api/reviews", async function (req, res) {
  try {
    const filter = {};
    if (req.query.stay) {
      if (!mongoose.isValidObjectId(req.query.stay)) {
        return res.status(400).json({ error: "Invalid stay id: " + req.query.stay });
      }
      filter.stay = req.query.stay;
    }
    if (req.query.rating) {
      const rating = Number(req.query.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ error: "rating must be a whole number from 1 to 5" });
      }
      filter.rating = rating;
    }
    const reviews = await Review.find(filter).sort({ date: -1, _id: -1 });
    res.json({ count: reviews.length, results: reviews });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== CREATE: POST a new review =====
// Body: { stay, author, rating, comment, userId? }
app.post("/api/reviews", async function (req, res) {
  try {
    const body = req.body || {};
    const missing = ["stay", "author", "rating", "comment"].filter(function (f) {
      return body[f] === undefined || body[f] === null || body[f] === "";
    });
    if (missing.length) {
      return res.status(400).json({ error: "Missing required fields: " + missing.join(", "), missing: missing });
    }
    if (!mongoose.isValidObjectId(body.stay)) {
      return res.status(400).json({ error: "Invalid stay id: " + body.stay });
    }
    const stay = await Stay.findById(body.stay);
    if (!stay) return res.status(404).json({ error: "Stay not found, so the review cannot be added" });

    // One review per account per stay (the page edits it with PUT instead).
    if (body.userId) {
      const existing = await Review.findOne({ stay: stay._id, userId: String(body.userId) });
      if (existing) {
        return res.status(409).json({ error: "You already reviewed this stay. Edit your review instead.", result: existing });
      }
    }

    const review = await Review.create({
      stay: stay._id,
      author: body.author,
      rating: Number(body.rating),
      comment: body.comment,
      userId: body.userId ? String(body.userId) : ""
    });
    res.status(201).json({ message: "Review added", result: review });
  } catch (err) {
    handleError(res, err);
  }
});

// ===== UPDATE: PUT a review (only the account that wrote it) =====
// Body: { userId, rating?, comment? }
app.put("/api/reviews/:id", async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid review id: " + req.params.id });
    }
    const body = req.body || {};
    if (body.rating === undefined && body.comment === undefined) {
      return res.status(400).json({ error: "Send rating and/or comment to change." });
    }
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ error: "Review not found" });
    if (!body.userId || !review.userId || review.userId !== String(body.userId)) {
      return res.status(403).json({ error: "You can only edit your own review." });
    }
    if (body.rating !== undefined) review.rating = Number(body.rating);
    if (body.comment !== undefined) review.comment = body.comment;
    review.edited = true;
    review.date = new Date().toISOString().slice(0, 10);
    await review.save();
    res.json({ message: "Review updated", result: review });
  } catch (err) {
    handleError(res, err);
  }
});

/* ===================================================================
   Other read-only routes
   =================================================================== */

// The countries, in slider order.
app.get("/api/destinations", async function (req, res) {
  try {
    const destinations = await Destination.find({}).sort({ order: 1, name: 1 });
    res.json({ count: destinations.length, results: destinations });
  } catch (err) {
    handleError(res, err);
  }
});

// The allowed stay types and amenities (straight from the Stay schema).
app.get("/api/meta", function (req, res) {
  res.json({ types: Stay.STAY_TYPES, amenities: Stay.AMENITIES });
});

// Quick check that the server and the database are up.
app.get("/api/health", function (req, res) {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

// Any other /api address: JSON 404 (instead of an HTML page).
app.use("/api", function (req, res) {
  res.status(404).json({ error: "Route not found: " + req.method + " " + req.originalUrl });
});

/* ===================================================================
   Front-end: serve the Phase 1 pages from ../frontend
   =================================================================== */
app.use(express.static(FRONTEND_DIR));

// Broken JSON in a request body -> 400 instead of an HTML error page.
app.use(function (err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON." });
  }
  console.error(err);
  res.status(500).json({ error: "Server error: " + err.message });
});

/* ===================================================================
   START: connect to MongoDB FIRST, then listen
   =================================================================== */
async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);
    const count = await Stay.countDocuments();
    if (count === 0) console.log("The stays collection is empty. Run: npm run seed");
    app.listen(PORT, function () {
      console.log("Server running at http://localhost:" + PORT);
      console.log("Website:  http://localhost:" + PORT + "/index.html");
      console.log("Try API:  http://localhost:" + PORT + "/api/stays?country=Egypt");
    });
  } catch (err) {
    console.log("Could not connect to MongoDB. Is the MongoDB service running?");
    console.log(err.message);
    process.exit(1);
  }
}

start();
