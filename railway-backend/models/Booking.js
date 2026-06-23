// Booking model for MongoDB
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  train: { type: mongoose.Schema.Types.ObjectId, ref: 'Train', required: true },
  seats: { type: Number, required: true },
  date: { type: Date, required: true }
});

module.exports = mongoose.model('Booking', bookingSchema);