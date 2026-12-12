const express = require("express");
const router = express.Router();
const { getDestinations , addDestinations,updateDestination,deleteDestination} = require("../controllers/destinationController");
router.get("/", getDestinations);
router.post("/", addDestinations);
router.put("/:name", updateDestination);
router.delete("/:name", deleteDestination);
module.exports = router;
