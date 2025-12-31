const Movie = require("../models/MovieModel");

module.exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find({}).sort({ createdAt: -1 });
    return res.json({ msg: "success", movies });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching movies", error: error.message });
  }
};

module.exports.getMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ msg: "Movie not found" });
    return res.json({ msg: "success", movie });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching movie", error: error.message });
  }
};

module.exports.createMovie = async (req, res) => {
  try {
    const payload = req.body;
    const movie = await Movie.create(payload);
    return res.status(201).json({ msg: "Movie created", movie });
  } catch (error) {
    return res.status(500).json({ msg: "Error creating movie", error: error.message });
  }
};

module.exports.updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Movie.findByIdAndUpdate(id, req.body, { new: true });
    return res.json({ msg: "Movie updated", movie: updated });
  } catch (error) {
    return res.status(500).json({ msg: "Error updating movie", error: error.message });
  }
};

module.exports.deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    await Movie.findByIdAndDelete(id);
    return res.json({ msg: "Movie deleted" });
  } catch (error) {
    return res.status(500).json({ msg: "Error deleting movie", error: error.message });
  }
};
