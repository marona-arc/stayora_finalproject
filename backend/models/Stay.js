// models/Stay.js - Stayora (MAIN collection: "stays")
// A SCHEMA describes the shape of ONE document (one stay = one property).
// A MODEL is the tool we use in server.js to talk to the "stays" collection.
const mongoose = require("mongoose");

// The values that the Explore filters and the Manage form offer.
const STAY_TYPES = ["Hotel", "Resort", "Apartment", "Villa"];
const AMENITIES = [
  "Free Wi-Fi", "Swimming pool", "Parking", "Gym", "Spa", "Restaurant",
  "Air conditioning", "Breakfast", "Beach access", "Airport shuttle",
  "Family rooms", "Private pool", "Sea view"
];

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/; // "14:00"
const DATE = /^\d{4}-\d{2}-\d{2}$/;       // "2027-02-01"

// One bookable room type inside a stay (a sub-document, it gets its own _id).
const roomSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Room name is required"], trim: true },
  bed: { type: String, required: [true, "Bed type is required"], trim: true },
  maxGuests: { type: Number, required: true, min: [1, "A room sleeps at least 1 guest"], max: 20 },
  price: { type: Number, required: [true, "Room price is required"], min: [1, "Price must be greater than 0"] },
  inventory: { type: Number, default: 1, min: 1 },  // how many identical units exist
  image: { type: String, default: "" },
  description: { type: String, default: "", trim: true },
  amenities: { type: [String], default: [] }
});

const staySchema = new mongoose.Schema(
  {
    code: { type: String, trim: true, unique: true, sparse: true }, // short reference, e.g. "stay-05"
    name: { type: String, required: [true, "Name is required"], trim: true, minlength: 3, maxlength: 80 },
    type: { type: String, required: [true, "Type is required"], enum: { values: STAY_TYPES, message: "Type must be Hotel, Resort, Apartment or Villa" } },
    country: { type: String, required: [true, "Country is required"], trim: true },
    city: { type: String, required: [true, "City is required"], trim: true },
    area: { type: String, default: "", trim: true },
    address: { type: String, default: "", trim: true },
    coordinates: {
      lat: { type: Number, min: -90, max: 90 },
      lng: { type: Number, min: -180, max: 180 }
    },
    currency: { type: String, required: [true, "Currency is required"], uppercase: true, match: [/^[A-Z]{3}$/, "Currency must be a 3-letter code"] },
    priceFrom: { type: Number, required: [true, "Price per night is required"], min: [1, "Price must be greater than 0"] },
    popularity: { type: Number, default: 50, min: 0, max: 100 },
    featured: { type: Boolean, default: false },
    maxGuests: { type: Number, required: [true, "Maximum guests is required"], min: [1, "At least 1 guest"], max: 20 },
    checkInTime: { type: String, default: "15:00", match: [TIME, "Check-in time must look like 14:00"] },
    checkOutTime: { type: String, default: "12:00", match: [TIME, "Check-out time must look like 12:00"] },
    timeZone: { type: String, required: true, default: "UTC" },
    taxRate: { type: Number, default: 0.1, min: 0, max: 1 },
    serviceFeeRate: { type: Number, default: 0.05, min: 0, max: 1 },
    cancellationPolicy: { type: String, default: "Free cancellation up to 24 hours before check-in.", trim: true },
    shortDescription: { type: String, required: [true, "Short description is required"], trim: true, maxlength: 200 },
    description: { type: String, required: [true, "Description is required"], trim: true, minlength: [20, "Description must be at least 20 characters"] },
    amenities: {
      type: [{ type: String, enum: { values: AMENITIES, message: "Unknown amenity: {VALUE}" } }],
      default: []
    },
    image: { type: String, required: [true, "Main image is required"], trim: true }, // Unsplash photo id or a full https URL
    imageAlt: { type: String, default: "", trim: true },
    gallery: [{ photo: { type: String, required: true }, alt: { type: String, default: "" } }],
    blockedDates: [{
      from: { type: String, required: true, match: DATE },
      to: { type: String, required: true, match: DATE },
      reason: { type: String, default: "Unavailable" }
    }],
    rooms: [roomSchema]
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// A stay must always have at least one room, otherwise it cannot be booked.
// Stays added from the Manage page get one "Standard Room" built from the
// stay's own price and capacity. While that is the only room, it follows
// the stay's price and capacity when they are edited.
staySchema.pre("validate", function () {
  if (!this.rooms || this.rooms.length === 0) {
    this.rooms = [{
      name: "Standard Room",
      bed: "1 king bed",
      maxGuests: this.maxGuests || 2,
      price: this.priceFrom || 1,
      inventory: 3,
      image: this.image,
      description: "Our standard room type at " + (this.name || "this stay") + ".",
      amenities: (this.amenities || []).slice(0, 3)
    }];
  } else if (this.rooms.length === 1 && this.rooms[0].name === "Standard Room") {
    this.rooms[0].price = this.priceFrom;
    this.rooms[0].maxGuests = this.maxGuests;
  }
  if (!this.imageAlt) this.imageAlt = this.name || "";
});

const Stay = mongoose.model("Stay", staySchema); // model "Stay" -> collection "stays"

module.exports = Stay;
module.exports.STAY_TYPES = STAY_TYPES;
module.exports.AMENITIES = AMENITIES;
