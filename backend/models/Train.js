const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    number: {
        type: String,
        required: true,
        unique: true
    },
    source: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    seatsAvailable: {
        type: Number,
        required: true,
        default: 100
    },
    departure: {
        type: String,
        required: true
    },
    arrival: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.models.Train || mongoose.model("Train", trainSchema);
