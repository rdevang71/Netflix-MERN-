const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  tmdbId: { type: Number, unique: true, required: false },
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  genres: { type: [String], default: [] },
  releaseDate: { type: String },
  runtime: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Movie", movieSchema);
