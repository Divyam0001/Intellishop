const Product = require('../models/Product');
const UserActivity = require('../models/UserActivity');

// Convert product to text vector
const buildProductText = (p) => {
  return [
    p.category,
    p.brand,
    ...(p.tags || []),
    p.name,
    p.description,
  ].join(' ').toLowerCase();
};

// Cosine similarity (simple word match score)
const similarityScore = (text1, text2) => {
  const words1 = text1.split(' ');
  const words2 = text2.split(' ');
  const set2 = new Set(words2);
  let match = 0;

  words1.forEach(w => {
    if (set2.has(w)) match++;
  });

  return match / Math.sqrt(words1.length * words2.length);
};

exports.getRecommendationsForUser = async (userId) => {
  // Get user viewed/cart products
  const activities = await UserActivity.find({ user: userId }).populate('product');

  if (activities.length === 0) {
    return Product.find().sort({ rating: -1 }).limit(8); // fallback
  }

  const viewedProducts = activities.map(a => a.product);
  const allProducts = await Product.find();

  let scores = [];

  for (let product of allProducts) {
    let score = 0;
    const text1 = buildProductText(product);

    viewedProducts.forEach(vp => {
      const text2 = buildProductText(vp);
      score += similarityScore(text1, text2);
    });

    scores.push({ product, score });
  }

  scores.sort((a, b) => b.score - a.score);

  return scores.slice(0, 8).map(s => s.product);
};