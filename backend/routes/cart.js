const express = require('express');
const router = express.Router();
// Cart is managed client-side in localStorage for simplicity
// This route can be used for cart syncing if needed
router.get('/ping', (req, res) => res.json({ message: 'Cart API ready' }));
module.exports = router;
