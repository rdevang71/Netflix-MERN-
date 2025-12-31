const User = require("../models/UserModel");

module.exports.getLikedMovies = async (req, res) => {
  try {
    const { email } = req.params;
    const user =  await User.findOne({ email });
    if (user) {
      return res.json({ msg: "success", movies: user.likedMovies });
    } else return res.json({ msg: "User with given email not found." });
  } catch (error) {
    return res.json({ msg: "Error fetching movies." });
  }
};

// Server route
module.exports.addToLikedMovies = async (req, res) => {
  try {
    const { email, data } = req.body;

    // Validate request parameters
    if (!email || !data) {
      return res.status(400).json({ msg: "Invalid request parameters" });
    }

    const user = await User.findOne({ email });

    if (user) {
      const { likedMovies } = user;
      const movieAlreadyLiked = likedMovies.find(({ id }) => id === data.id);

      if (!movieAlreadyLiked) {
        const updatedUser = await User.findByIdAndUpdate(
          user._id,
          {
            likedMovies: [...user.likedMovies, data],
          },
          { new: true }
        );

        return res.status(200).json({ msg: "Movie successfully added to liked list.", user: updatedUser });
      } else {
        return res.status(200).json({ msg: "Movie already added to the liked list." });
      }
    } else {
      const newUser = await User.create({ email, likedMovies: [data] });
      return res.status(200).json({ msg: "Movie successfully added to liked list.", user: newUser });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error adding movie to the liked list", error: error.message });
  }
};


module.exports.removeFromLikedMovies = async (req, res) => {
  try {
    const { email, movieId } = req.body;
    const user = await User.findOne({ email });

    if (user) {
      const movies = user.likedMovies;
      const movieIndex = movies.findIndex(({ id }) => id === movieId);

      if (movieIndex !== -1) {
        movies.splice(movieIndex, 1);

        const updatedUser = await User.findByIdAndUpdate(
          user._id,
          {
            likedMovies: movies,
          },
          { new: true }
        );

        return res.json({ msg: "Movie successfully removed.", movies: updatedUser.likedMovies });
      } else {
        return res.status(404).json({ msg: "Movie not found." });
      }
    } else {
      return res.status(404).json({ msg: "User with given email not found." });
    }
  } catch (error) {
    return res.json({ msg: "Error removing movie from the liked list" });
  }
};

// Watchlist endpoints
module.exports.getWatchlist = async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });
    if (user) return res.json({ msg: "success", watchlist: user.watchlist });
    return res.status(404).json({ msg: "User not found" });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching watchlist" });
  }
};

module.exports.addToWatchlist = async (req, res) => {
  try {
    const { email, data } = req.body;
    if (!email || !data) return res.status(400).json({ msg: "Invalid request" });
    const user = await User.findOne({ email });
    if (user) {
      const exists = user.watchlist.find(({ id }) => id === data.id);
      if (exists) return res.status(200).json({ msg: "Already in watchlist" });
      const updated = await User.findByIdAndUpdate(user._id, { watchlist: [...user.watchlist, data] }, { new: true });
      return res.json({ msg: "Added to watchlist", watchlist: updated.watchlist });
    } else {
      const newUser = await User.create({ email, watchlist: [data] });
      return res.json({ msg: "Added to watchlist", watchlist: newUser.watchlist });
    }
  } catch (error) {
    return res.status(500).json({ msg: "Error adding to watchlist", error: error.message });
  }
};

module.exports.removeFromWatchlist = async (req, res) => {
  try {
    const { email, itemId } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });
    const list = user.watchlist.filter((it) => it.id !== itemId);
    const updated = await User.findByIdAndUpdate(user._id, { watchlist: list }, { new: true });
    return res.json({ msg: "Removed from watchlist", watchlist: updated.watchlist });
  } catch (error) {
    return res.status(500).json({ msg: "Error removing from watchlist" });
  }
};

// Simple history append
module.exports.addToHistory = async (req, res) => {
  try {
    const { email, data } = req.body;
    if (!email || !data) return res.status(400).json({ msg: "Invalid request" });
    const user = await User.findOne({ email });
    if (user) {
      const updated = await User.findByIdAndUpdate(user._id, { history: [...user.history, data] }, { new: true });
      return res.json({ msg: "Added to history", history: updated.history });
    } else {
      const newUser = await User.create({ email, history: [data] });
      return res.json({ msg: "Added to history", history: newUser.history });
    }
  } catch (error) {
    return res.status(500).json({ msg: "Error adding to history" });
  }
};