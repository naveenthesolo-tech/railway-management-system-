const express = require('express');
const router = express.Router();
const Train = require('../models/Train');

// Get all trains
router.get('/', async (req, res) => {
  const trains = await Train.find();
  res.json(trains);
});

// Add a new train
router.post('/', async (req, res) => {
  try {
    const train = new Train(req.body);
    await train.save();
    res.status(201).json(train);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
