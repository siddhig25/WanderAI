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
    const deletedTrip = await Trip.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deletedTrip) {
      return res.status(404).json({
        message: "Trip not found or you are not authorized to delete it.",
      });
    }

    res.status(200).json({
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
