const Show = require("../models/ShowModel");

module.exports.getAllShows = async (req, res) => {
  try {
    const shows = await Show.find({}).sort({ createdAt: -1 });
    return res.json({ msg: "success", shows });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching shows", error: error.message });
  }
};

module.exports.getShow = async (req, res) => {
  try {
    const { id } = req.params;
    const show = await Show.findById(id);
    if (!show) return res.status(404).json({ msg: "Show not found" });
    return res.json({ msg: "success", show });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching show", error: error.message });
  }
};

module.exports.createShow = async (req, res) => {
  try {
    const payload = req.body;
    const show = await Show.create(payload);
    return res.status(201).json({ msg: "Show created", show });
  } catch (error) {
    return res.status(500).json({ msg: "Error creating show", error: error.message });
  }
};

module.exports.updateShow = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Show.findByIdAndUpdate(id, req.body, { new: true });
    return res.json({ msg: "Show updated", show: updated });
  } catch (error) {
    return res.status(500).json({ msg: "Error updating show", error: error.message });
  }
};

module.exports.deleteShow = async (req, res) => {
  try {
    const { id } = req.params;
    await Show.findByIdAndDelete(id);
    return res.json({ msg: "Show deleted" });
  } catch (error) {
    return res.status(500).json({ msg: "Error deleting show", error: error.message });
  }
};
