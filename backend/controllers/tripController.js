const Trip = require("../models/Trip");

// Save Trip
const saveTrip = async (req, res) => {
  try {
    const { destination, itinerary } = req.body;

    const trip = await Trip.create({
      user: req.user.id,
      destination,
      itinerary,
    });

    res.status(201).json({
      message: "Trip saved successfully.",
      trip,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Logged-in User Trips
const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(trips);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Trip
const deleteTrip = async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);

    res.json({
      message: "Trip deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveTrip,
  getTrips,
  deleteTrip,
};
