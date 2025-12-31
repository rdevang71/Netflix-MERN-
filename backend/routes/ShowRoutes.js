const {
  getAllShows,
  getShow,
  createShow,
  updateShow,
  deleteShow,
} = require("../controllers/ShowController");

const router = require("express").Router();

router.get("/", getAllShows);
router.get("/:id", getShow);
router.post("/", createShow);
router.put("/:id", updateShow);
router.delete("/:id", deleteShow);

module.exports = router;
