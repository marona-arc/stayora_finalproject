// seed.js - Stayora
// Run ONCE (or any time you want to reset the database): npm run seed
// It copies the destinations, stays and reviews from data.js into MongoDB.
require("dotenv").config();
const mongoose = require("mongoose");
const Stay = require("./models/Stay");
const Review = require("./models/Review");
const Destination = require("./models/Destination");
const { destinations, stays, reviews } = require("./data.js");

// Same address as server.js
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/stayoraDB";

async function seed() {
  let failed = false;
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    // 1. Empty the collections so we do not get duplicates if we run this twice
    const removed = await Promise.all([Destination.deleteMany({}), Stay.deleteMany({}), Review.deleteMany({})]);
    console.log("Removed old documents:", removed.map(function (r) { return r.deletedCount; }).join(" / "), "(destinations / stays / reviews)");

    // 2. Insert everything (insertMany checks every document against its schema)
    const insertedDestinations = await Destination.insertMany(destinations);
    console.log("Inserted destinations:", insertedDestinations.length);
    const insertedStays = await Stay.insertMany(stays);
    console.log("Inserted stays:", insertedStays.length);
    const insertedReviews = await Review.insertMany(reviews);
    console.log("Inserted reviews:", insertedReviews.length);

    // 3. Build the indexes (for example the unique "code" of a stay)
    await Promise.all([Stay.syncIndexes(), Destination.syncIndexes(), Review.syncIndexes()]);
    console.log("Done. Start the server with: npm run dev");
  } catch (err) {
    failed = true;
    console.log("Seeding failed:", err.message);
    if (err.message.indexOf("ECONNREFUSED") !== -1) {
      console.log("Is the MongoDB service running? (Windows: Services -> MongoDB Server -> Start)");
    }
  } finally {
    await mongoose.disconnect(); // close the connection so the script ends
    if (failed) process.exitCode = 1;
  }
}

seed();
