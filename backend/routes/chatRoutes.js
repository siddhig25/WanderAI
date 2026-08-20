const express = require("express");


const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { chatWithTrip } = require("../controllers/chatController");

// Only logged-in users can use AI chat
router.post("/", authMiddleware, chatWithTrip);

module.exports = router;