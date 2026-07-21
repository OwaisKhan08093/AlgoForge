const express = require("express");

const {
    getMyProgress,
    updateCurrentTopic,
    completeTopic,
} = require("../controllers/progressController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET LOGGED-IN USER'S PROGRESS

router.get("/", protect, getMyProgress);

// UPDATE CURRENT TOPIC

router.put("/current", protect, updateCurrentTopic);

// MARK TOPIC AS COMPLETED

router.put("/complete", protect, completeTopic);

module.exports = router;
