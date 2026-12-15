// models/Destination.js - Stayora ("destinations" collection)
// The countries Stayora covers. Used by the homepage slider, the
// Destinations page, the Explore filters and the Manage form.
const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true }, // "egypt"
    name: { type: String, required: true, trim: true },                                // "Egypt"
    region: { type: String, required: true, trim: true },
    currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/ },
    usdRate: { type: Number, required: true, min: 0 }, // FIXED demo value, only to compare prices
    timeZone: { type: String, required: true },
    cities: { type: [String], validate: [(v) => v.length > 0, "At least one city"] },
    image: { type: String, required: true },
    imageAlt: { type: String, default: "" },
    description: { type: String, required: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Destination", destinationSchema);
