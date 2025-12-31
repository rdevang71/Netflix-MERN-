const {
  addToLikedMovies,
  getLikedMovies,
  removeFromLikedMovies,
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  addToHistory,
} = require("../controllers/UserController");

const router = require("express").Router();

router.get("/liked/:email", getLikedMovies);
router.post("/add", addToLikedMovies);
router.put("/remove", removeFromLikedMovies);

router.get("/watchlist/:email", getWatchlist);
router.post("/watchlist/add", addToWatchlist);
router.put("/watchlist/remove", removeFromWatchlist);

router.post("/history/add", addToHistory);

module.exports = router;
