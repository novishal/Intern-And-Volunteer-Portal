const express = require("express");
const router = express.Router();
const Applicant = require("../models/Applicant");
const mongoose = require('mongoose');

// POST - Save applicant
router.post("/", async (req, res) => {
  try {
    const newApplicant = new Applicant(req.body);
    const saved = await newApplicant.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET - All applicants
router.get("/", async (req, res) => {
  try {
    const applicants = await Applicant.find();
    res.status(200).json(applicants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  DELETE - Delete applicant by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    console.log("❌ Invalid ID format:", id);
    return res.status(400).json({ error: "Invalid applicant ID format" });
  }

  const exists = await Applicant.findById(id);
  if (!exists) {
    console.log("❌ Applicant NOT FOUND in DB:", id);
    return res.status(404).json({ error: "Applicant not found" });
  }

  try {
    await Applicant.findByIdAndDelete(id);
    res.json({ message: "Applicant deleted successfully" });
  } catch (err) {
    console.error("Error deleting:", err);
    res.status(500).json({ error: "Server error while deleting" });
  }
});

module.exports = router;
