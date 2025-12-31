const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    max: 50,
  },
  likedMovies: { type: Array, default: [] },
  watchlist: { type: Array, default: [] },
  history: { type: Array, default: [] },
  role: { type: String, default: "user" },
});

module.exports = mongoose.model("users", userSchema);