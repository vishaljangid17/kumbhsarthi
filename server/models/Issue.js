const mongoose = require("mongoose");
const text = (maxlength) => ({ type: String, required: true, trim: true, maxlength });
module.exports = mongoose.model("Issue", new mongoose.Schema(
  { category: text(40), location: text(120), description: text(1000) }, { timestamps: true }));
