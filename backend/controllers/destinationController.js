

const getDestinations = async (req, res) => {
  try {
    const destinations = [
      { name: "Tokyo", country: "Japan" },
      { name: "Paris", country: "France" },
      { name: "Bali", country: "Indonesia" },
    ];

    const country = req.query.country;

    const filteredDestinations = country
      ? destinations.filter(
          (destination) =>
            destination.country.toLowerCase() === country.toLowerCase(),
        )
      : destinations;

    res.status(200).json({
      success: true,
      count: destinations.length,
      count: filteredDestinations.length,
      destinations: filteredDestinations,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch trips.",
      err: err.meassage,
    });
  }
};

const addDestinations = async (req, res) => {
  try {
    const { name, country } = req.body;

    if (!name || !country) {
      return res.status(400).json({
        success: false,
        message: "Name and Country are required"
      });
    }

    const newDestinations = { name, country };

    res.status(201).json({
      success: true,
      message: "Destination added successfully.",
      destination: newDestinations
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add destination",
      error: error.message
    });
  }
};

const updateDestination = async (req, res) => {
  try {
    const name = req.params.name;
    const { country } = req.body;

    const destinations = [
      { name: "Tokyo", country: "Japan" },
      { name: "Paris", country: "France" },
      { name: "Bali", country: "Indonesia" },
    ];

    const destination = destinations.find(
      (item) => item.name.toLowerCase() === name.toLowerCase(),
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found",
      });
    }

    if (!country) {
      return res.status(400).json({
        success: false,
        message: "Country is required",
      });
    }

    destination.country = country;

    res.status(200).json({
      success: true,
      message: "Destination updated successfully",
      destination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update destination",
      error: error.message,
    });
  }
};

const deleteDestination = async (req, res) => {
  try {
    const name = req.params.name;

    const destinations = [
      { name: "Tokyo", country: "Japan" },
      { name: "Paris", country: "France" },
      { name: "Bali", country: "Indonesia" },
    ];

    const index = destinations.findIndex(
      (destination) =>
        destination.name.toLowerCase() === name.toLowerCase()
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Destination not found",
      });
    }

    const deletedDestination = destinations.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "Destination deleted successfully",
      destination: deletedDestination[0],
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete destination",
      error: error.message,
    });
  }
};

module.exports = { getDestinations, addDestinations, updateDestination, deleteDestination};
