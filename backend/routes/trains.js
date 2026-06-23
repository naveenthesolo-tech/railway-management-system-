const express = require("express");
const router = express.Router();
const Train = require("../models/train");

// Get all trains
router.get("/", async (req, res) => {
    try {
        const trains = await Train.find({}); // ensure await is present
        console.log("GET /api/trains →", trains.length, "records");
        return res.json(trains);
    } catch (err) {
        console.error("Error fetching trains", err);
        return res.status(500).json({ error: "Server error" });
    }
});

// Search trains by source and destination
router.get("/search", async (req, res) => {
    try {
        const { from, to } = req.query;
        const trains = await Train.find({
            source: { $regex: from, $options: "i" },
            destination: { $regex: to, $options: "i" }
        });
        res.json(trains);
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});

// Add a new train (for seeding data)
router.post("/", async (req, res) => {
    try {
        const train = new Train(req.body);
        await train.save();
        res.status(201).json(train);
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});

module.exports = router;
