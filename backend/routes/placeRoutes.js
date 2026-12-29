const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const Place = require("../models/Place");

const router = express.Router();

// Get all places
router.get("/", async (req, res) => {
  try {
    const places = await Place.find();
    res.json(places);
  } catch (error) {
    console.error("GET places error:", error);

    res.status(500).json({
      message: "Failed to fetch places",
      error: error.message
    });
  }
});

// Get one place by ID
router.get("/:id", async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);

    if (!place) {
      return res.status(404).json({
        message: "Place not found"
      });
    }

    res.json(place);
  } catch (error) {
    res.status(400).json({
      message: "Invalid place ID",
      error: error.message
    });
  }
});

// Add a new place
router.post("/", authMiddleware, async (req, res) => {
  try {
    const place = new Place(req.body);
    const savedPlace = await place.save();

    res.status(201).json(savedPlace);
  } catch (error) {
    res.status(400).json({
      message: "Failed to add place",
      error: error.message
    });
  }
});

// Update a place
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedPlace = await Place.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedPlace) {
      return res.status(404).json({
        message: "Place not found"
      });
    }

    res.json(updatedPlace);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update place",
      error: error.message
    });
  }
});


 // Delete a place
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedPlace = await Place.findByIdAndDelete(
      req.params.id
    );

    if (!deletedPlace) {
      return res.status(404).json({
        message: "Place not found"
      });
    }

    res.json({
      message: "Place deleted successfully",
      place: deletedPlace
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete place",
      error: error.message
    });
  }
});


module.exports = router;