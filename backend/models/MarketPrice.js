
const mongoose = require("mongoose");

const marketPriceSchema = new mongoose.Schema(
  {
    state: {
      type: String,
      required: true,
      default: "Telangana"
    },

    district: {
      type: String,
      required: true
    },

    market: {
      type: String,
      required: true
    },

    commodity: {
      type: String,
      required: true
    },

    variety: {
      type: String,
      default: ""
    },

    arrivalDate: {
      type: Date,
      required: true
    },

    minPrice: Number,
    maxPrice: Number,
    modalPrice: Number,

    fetchedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent duplicate records for the same
// commodity, variety, market and arrival date.
marketPriceSchema.index(
  {
    state: 1,
    district: 1,
    market: 1,
    commodity: 1,
    variety: 1,
    arrivalDate: 1
  },
  { unique: true }
);

module.exports = mongoose.model(
  "MarketPrice",
  marketPriceSchema
);
