// Train model for MongoDB
const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  name: { type: String, required: true },
  number: { type: String, required: true, unique: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  seatsAvailable: { type: Number, required: true }
});

module.exports = mongoose.model('Train', trainSchema);