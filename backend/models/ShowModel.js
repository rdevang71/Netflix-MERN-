const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
  tmdbId: { type: Number, unique: true, required: false },
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  genres: { type: [String], default: [] },
  firstAirDate: { type: String },
  seasons: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Show", showSchema);
