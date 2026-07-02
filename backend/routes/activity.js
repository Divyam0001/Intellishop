const express = require('express');
const router = express.Router();
const UserActivity = require('../models/UserActivity');

// log activity
router.post('/', async (req, res) => {
  try {
    const { userId, productId, action } = req.body;

    await UserActivity.create({
      user: userId,
      product: productId,
      action
    });

    res.json({ message: 'Activity saved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;