// backend/models/Listing.js
const mongoose = require("mongoose");

const CATEGORIES = [
  "vehicles",
  "property",
  "mobiles",
  "electronics",
  "home_garden",
  "jobs",
  "services",
  "agriculture",
  "animals",
  "fashion_beauty",
];

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true },

    category: {
      type: String,
      required: true,
      enum: CATEGORIES,
      trim: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    images: [{ type: String }],

    status: {
      type: String,
      enum: ["active", "sold"],
      default: "active",
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);
module.exports.CATEGORIES = CATEGORIES;