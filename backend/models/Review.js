// models/Review.js - Stayora (SECOND collection: "reviews")
// Reviews are created by visitors with the review form on details.html.
const mongoose = require("mongoose");

function todayString() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

const reviewSchema = new mongoose.Schema(
  {
    // Which stay the review is about (a reference to a document in "stays")
    stay: { type: mongoose.Schema.Types.ObjectId, ref: "Stay", required: [true, "stay is required"] },
    author: { type: String, required: [true, "author is required"], trim: true, minlength: [2, "author must be at least 2 characters"], maxlength: 60 },
    rating: {
      type: Number, required: [true, "rating is required"],
      min: [1, "rating must be from 1 to 5"], max: [5, "rating must be from 1 to 5"],
      validate: { validator: Number.isInteger, message: "rating must be a whole number" }
    },
    comment: { type: String, required: [true, "comment is required"], trim: true, minlength: [10, "comment must be at least 10 characters"], maxlength: [600, "comment must be at most 600 characters"] },
    date: { type: String, default: todayString, match: /^\d{4}-\d{2}-\d{2}$/ }, // the day shown on the page
    userId: { type: String, default: "" }, // demo account id from the browser (empty for seeded reviews)
    edited: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema); // -> collection "reviews"

module.exports = Review;
