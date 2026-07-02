const mongoose = require('mongoose');

const userActivitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  action: { type: String, enum: ['view', 'cart', 'purchase'], default: 'view' },
}, { timestamps: true });

module.exports = mongoose.model('UserActivity', userActivitySchema);