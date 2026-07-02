const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');

// Save viewed product
router.post('/view/:id', protect, async (req, res) => {
  try {
    const productId = req.params.id;

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { viewedProducts: productId }
    });

    res.status(200).json({ message: 'View saved' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving view' });
  }
});

module.exports = router;