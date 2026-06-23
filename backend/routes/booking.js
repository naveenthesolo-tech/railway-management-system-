const express = require("express");
const Booking = require("../models/Booking");
const Train = require("../models/Train");
const router = express.Router();

// Create a booking
router.post("/", async (req, res) => {
    try {
        const { user, train, seats, date } = req.body;

        // Check seat availability
        const trainDoc = await Train.findById(train);
        if (!trainDoc) {
            return res.status(404).json({ error: "Train not found" });
        }

        if (trainDoc.seatsAvailable < seats) {
            return res.status(400).json({ error: "Not enough seats available" });
        }

        // Create booking
        const booking = new Booking({
            user,
            train,
            seats,
            date: date || new Date()
        });

        await booking.save();

        // Update seat availability
        trainDoc.seatsAvailable -= seats;
        await trainDoc.save();

        res.status(201).json({
            message: "Booking successful",
            success: true,
            booking
        });
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});

// Get user bookings
router.get("/user/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const bookings = await Booking.find({ user: userId }).populate("train");
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});

// Cancel booking
router.put("/:bookingId/cancel", async (req, res) => {
    try {
        const { bookingId } = req.params;
        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.status(404).json({ error: "Booking not found" });
        }

        booking.status = "cancelled";
        await booking.save();

        // Restore seats to train
        const train = await Train.findById(booking.train);
        if (train) {
            train.seatsAvailable += booking.seats;
            await train.save();
        }

        res.json({ message: "Booking cancelled successfully", booking });
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});

module.exports = router;
