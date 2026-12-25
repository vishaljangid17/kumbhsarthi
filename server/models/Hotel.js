
const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["Hotel", "Lodge", "Guest House", "Dharamshala"],
      default: "Hotel",
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    area: {
      type: String,
      required: true,
      trim: true,
    },
    pricePerNight: {
      type: Number,
      min: 0,
      default: null,
    },
    contactNumber: {
      type: String,
      trim: true,
      default: "",
    },
    amenities: [{
      type: String,
      trim: true,
    }],
    availabilityStatus: {
      type: String,
      enum: ["Available", "Unavailable", "Contact to Confirm"],
      default: "Contact to Confirm",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hotel", hotelSchema);
