const express = require('express');
const router = express.Router();
const https = require('https');
const Product = require('../models/Product');

// ─── POST /api/chat ───────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // ── Check Groq API Key ────────────────────────────────────────────────────
    const groqKey = process.env.GROQ_API_KEY;
    if (!groqKey || groqKey === 'your_groq_api_key_here') {
      return res.status(500).json({ error: 'GROQ_API_KEY not configured in .env' });
    }

    // ── Step 1: Fetch relevant products from MongoDB ──────────────────────────
    const keywords = message.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(' ')
      .filter(w => w.length > 2 && ![
        'the','and','for','are','what','have','you','can','this',
        'that','with','how','much','does','any','show','tell',
        'get','buy','want','need','looking','please','give','me'
      ].includes(w));

    let productContext = '';

    if (keywords.length > 0) {
      const searchRegex = keywords.map(k => new RegExp(k, 'i'));
      const matchedProducts = await Product.find({
        $or: [
          { name: { $in: searchRegex } },
          { category: { $in: searchRegex } },
          { brand: { $in: searchRegex } },
          { tags: { $in: keywords } },
          { description: { $in: searchRegex } },
        ]
      })
        .select('name price originalPrice category brand stock rating numReviews featured')
        .limit(6)
        .lean();

      if (matchedProducts.length > 0) {
        productContext = '\n\nRELEVANT PRODUCTS FROM OUR STORE:\n' +
          matchedProducts.map(p => {
            const discount = p.originalPrice
              ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
            return `• ${p.name} | Brand: ${p.brand} | Category: ${p.category} | Price: Rs.${p.price.toLocaleString()}${discount > 0 ? ` (${discount}% OFF from Rs.${p.originalPrice.toLocaleString()})` : ''} | Stock: ${p.stock > 0 ? p.stock + ' available' : 'Out of stock'} | Rating: ${p.rating}/5 (${p.numReviews} reviews)`;
          }).join('\n');
      }
    }

    const allCategories = await Product.distinct('category');
    const totalProducts = await Product.countDocuments();

    // ── Step 2: Build system prompt ───────────────────────────────────────────
    const systemPrompt = `You are ShopBot, a friendly and helpful AI shopping assistant for IntelliShop — a premium Indian e-commerce store.

ABOUT INTELLISHOP:
- Total products: ${totalProducts}+
- Categories: ${allCategories.join(', ')}
- Free delivery on orders over Rs.500
- 30-day easy returns
- Secure payments (COD + online)
- Based in India, prices in Indian Rupees (Rs.)
${productContext}

YOUR RULES:
- Be friendly, enthusiastic and use emojis occasionally
- Keep responses concise (2-4 sentences unless listing products)
- Always mention prices in Rs. (Indian Rupees)
- If stock is 0, say it is out of stock
- For order tracking, tell user to visit the Orders page
- Only recommend products from our store listed above`;

    // ── Step 3: Build messages for Groq ──────────────────────────────────────
    const groqMessages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-10).map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    // ── Step 4: Call Groq API ─────────────────────────────────────────────────
    const requestPayload = JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: groqMessages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const groqResponse = await callGroqAPI(groqKey, requestPayload);

    if (groqResponse.error) {
      console.error('Groq API Error:', groqResponse.error.message);
      return res.status(500).json({ error: `Groq error: ${groqResponse.error.message}` });
    }

    const reply = groqResponse?.choices?.[0]?.message?.content;

    if (!reply) {
      console.error('No reply from Groq:', JSON.stringify(groqResponse));
      return res.status(500).json({ error: 'No response received from Groq.' });
    }

    console.log('✅ Groq reply sent successfully');
    res.json({ reply, productsFound: !!productContext });

  } catch (err) {
    console.error('Chat route error:', err.message);
    res.status(500).json({ error: err.message || 'Something went wrong.' });
  }
});

// ── Groq REST API helper ──────────────────────────────────────────────────────
function callGroqAPI(apiKey, body) {
  return new Promise((resolve, reject) => {
    const bodyBuffer = Buffer.from(body, 'utf8');

    const options = {
      hostname: 'api.groq.com',
      path: '/openai/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Length': bodyBuffer.length,
      },
    };

    const req = https.request(options, (response) => {
      let data = '';
      console.log('Groq HTTP status:', response.statusCode);
      response.on('data', chunk => { data += chunk; });
      response.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          console.error('Groq unparseable response:', data.substring(0, 200));
          reject(new Error('Failed to parse Groq response'));
        }
      });
    });

    req.on('error', (err) => {
      console.error('Network error:', err.message);
      reject(err);
    });

    req.write(bodyBuffer);
    req.end();
  });
}

module.exports = router;
