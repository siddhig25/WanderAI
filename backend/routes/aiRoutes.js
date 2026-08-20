const express = require("express");

const router = express.Router();

const { generateTrip } = require("../controllers/aiController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/generate", authMiddleware, generateTrip);

module.exports = router;
