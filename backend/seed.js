const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/ecommerce');

const UserSchema = new mongoose.Schema({ name: String, email: String, password: String, isAdmin: Boolean }, { timestamps: true });
const ProductSchema = new mongoose.Schema({ name: String, description: String, price: Number, originalPrice: Number, category: String, brand: String, images: [String], stock: Number, sold: { type: Number, default: 0 }, reviews: [], rating: { type: Number, default: 0 }, numReviews: { type: Number, default: 0 }, featured: Boolean, tags: [String] }, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Product = mongoose.model('Product', ProductSchema);

async function seed() {
  await User.deleteMany();
  await Product.deleteMany();

  const hashedPass = await bcrypt.hash('admin123', 12);
  await User.create([
    { name: 'Admin User', email: 'admin@intellishop.com', password: hashedPass, isAdmin: true },
    { name: 'Priya Patel', email: 'priya@intellishop.com', password: await bcrypt.hash('priya123', 12), isAdmin: false },
    { name: 'Divyam Kumar', email: 'divyam@intellishop.com', password: await bcrypt.hash('user123', 12), isAdmin: false },
    { name: 'Rahul Verma', email: 'rahul@intellishop.com', password: await bcrypt.hash('rahul123', 12), isAdmin: false },
  ]);

  await Product.create([

    // ═══════════════════════════════════════════════════
    // 📱 ELECTRONICS (12 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'iPhone 15 Pro Max',
      description: 'The most powerful iPhone ever with A17 Pro chip and titanium design. Features ProMotion display, 48MP main camera, USB-C and all-day battery life.',
      price: 134900, originalPrice: 149900,
      category: 'Electronics', brand: 'Apple',
      images: [
        'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a7?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&h=500&fit=crop',
      ],
      stock: 25, featured: true, rating: 4.8, numReviews: 124,
      tags: ['smartphone', 'apple', 'ios'],
    },
    {
      name: 'Samsung Galaxy S24 Ultra',
      description: 'Galaxy AI meets the ultimate Galaxy experience. Built-in S Pen, 200MP camera, titanium frame and powerful Snapdragon 8 Gen 3 chip.',
      price: 124999, originalPrice: 134999,
      category: 'Electronics', brand: 'Samsung',
      images: [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&h=500&fit=crop',
      ],
      stock: 18, featured: true, rating: 4.7, numReviews: 98,
      tags: ['smartphone', 'samsung', 'android'],
    },
    {
      name: 'Sony WH-1000XM5 Headphones',
      description: 'Industry-leading noise canceling with 8 microphones. Crystal clear hands-free calling, Multipoint connection and up to 30-hour battery life.',
      price: 24990, originalPrice: 29990,
      category: 'Electronics', brand: 'Sony',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=500&fit=crop',
      ],
      stock: 42, featured: true, rating: 4.9, numReviews: 210,
      tags: ['headphones', 'audio', 'wireless'],
    },
    {
      name: 'MacBook Air M2',
      description: 'Supercharged by the M2 chip. Strikingly thin design with a 13.6-inch Liquid Retina display, MagSafe charging and 18-hour battery life.',
      price: 114900, originalPrice: 119900,
      category: 'Electronics', brand: 'Apple',
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&h=500&fit=crop',
      ],
      stock: 15, featured: true, rating: 4.9, numReviews: 176,
      tags: ['laptop', 'apple', 'macbook'],
    },
    {
      name: 'Apple Watch Series 9',
      description: 'The most powerful Apple Watch. S9 chip, brighter Always-On display, Double Tap gesture and advanced health sensors. Carbon neutral option.',
      price: 41900, originalPrice: 44900,
      category: 'Electronics', brand: 'Apple',
      images: [
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: true, rating: 4.7, numReviews: 89,
      tags: ['smartwatch', 'apple', 'wearable'],
    },
    {
      name: 'Sony 4K OLED TV 55"',
      description: 'Breathtaking OLED picture quality. Cognitive Processor XR, Dolby Vision & Atmos, Google TV and perfect blacks for cinematic experience.',
      price: 149990, originalPrice: 179990,
      category: 'Electronics', brand: 'Sony',
      images: [
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1571415060716-baff5f717d8c?w=600&h=500&fit=crop',
      ],
      stock: 10, featured: false, rating: 4.6, numReviews: 54,
      tags: ['tv', 'oled', '4k', 'sony'],
    },
    {
      name: 'iPad Pro M2 12.9"',
      description: 'The ultimate iPad with M2 chip, Liquid Retina XDR display, ProMotion technology and up to 16GB RAM for pro-level performance.',
      price: 112900, originalPrice: 124900,
      category: 'Electronics', brand: 'Apple',
      images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.8, numReviews: 143,
      tags: ['tablet', 'apple', 'ipad'],
    },
    {
      name: 'Dell XPS 15 Laptop',
      description: 'Premium 15.6-inch OLED laptop with Intel Core i9, 32GB RAM and RTX 4060. Stunning InfinityEdge display with 3.5K resolution.',
      price: 189990, originalPrice: 209990,
      category: 'Electronics', brand: 'Dell',
      images: [
        'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=500&fit=crop',
      ],
      stock: 12, featured: false, rating: 4.7, numReviews: 67,
      tags: ['laptop', 'dell', 'windows'],
    },
    {
      name: 'JBL Flip 6 Bluetooth Speaker',
      description: 'Powerful sound in a compact package. IP67 waterproof and dustproof, 12-hour playtime, PartyBoost to connect multiple speakers.',
      price: 8999, originalPrice: 11999,
      category: 'Electronics', brand: 'JBL',
      images: [
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: false, rating: 4.6, numReviews: 189,
      tags: ['speaker', 'bluetooth', 'jbl', 'portable'],
    },
    {
      name: 'Canon EOS R50 Camera',
      description: 'Compact mirrorless camera with 24.2MP sensor, 4K video, dual pixel autofocus and creator-friendly features. Perfect for photos and reels.',
      price: 64990, originalPrice: 74990,
      category: 'Electronics', brand: 'Canon',
      images: [
        'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=500&fit=crop',
      ],
      stock: 18, featured: true, rating: 4.7, numReviews: 76,
      tags: ['camera', 'canon', 'photography'],
    },
    {
      name: 'OnePlus 12 5G',
      description: 'Snapdragon 8 Gen 3, Hasselblad triple camera, 100W SUPERVOOC charging and 5400mAh battery. A flagship killer with stunning display.',
      price: 64999, originalPrice: 69999,
      category: 'Electronics', brand: 'OnePlus',
      images: [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: false, rating: 4.6, numReviews: 112,
      tags: ['smartphone', 'oneplus', 'android'],
    },
    {
      name: 'Nintendo Switch OLED',
      description: 'Play at home or on the go with the vibrant 7-inch OLED screen. Enhanced audio, wide adjustable stand and 64GB internal storage.',
      price: 34999, originalPrice: 37999,
      category: 'Electronics', brand: 'Nintendo',
      images: [
        'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&h=500&fit=crop',
      ],
      stock: 28, featured: true, rating: 4.8, numReviews: 234,
      tags: ['gaming', 'nintendo', 'console'],
    },

    // ═══════════════════════════════════════════════════
    // 👗 WOMEN'S FASHION (18 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Women\'s Red Bodycon Dress',
      description: 'Stunning figure-hugging red bodycon dress with off-shoulder neckline. Stretchy fabric that flatters every curve. Perfect for parties and nights out.',
      price: 2999, originalPrice: 4999,
      category: "Women's Fashion", brand: 'Zara',
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.7, numReviews: 203,
      tags: ['dress', 'bodycon', 'party', 'womens'],
    },
    {
      name: 'Floral Maxi Dress',
      description: 'Gorgeous flowing maxi dress with vibrant floral print. Adjustable spaghetti straps, V-neckline and side slit. Perfect for beach and brunches.',
      price: 2499, originalPrice: 3999,
      category: "Women's Fashion", brand: 'H&M',
      images: [
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=500&fit=crop',
      ],
      stock: 60, featured: true, rating: 4.6, numReviews: 178,
      tags: ['dress', 'maxi', 'floral', 'womens'],
    },
    {
      name: 'Black Mini Skirt & Crop Top Set',
      description: 'Chic co-ord set featuring a fitted crop top and flared mini skirt. Premium fabric with elegant finish. Perfect for evenings out.',
      price: 1999, originalPrice: 3499,
      category: "Women's Fashion", brand: 'Mango',
      images: [
        'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=500&fit=crop',
      ],
      stock: 50, featured: true, rating: 4.5, numReviews: 145,
      tags: ['skirt', 'crop top', 'set', 'womens'],
    },
    {
      name: 'Women\'s Elegant Silk Saree',
      description: 'Pure silk Kanjivaram saree with intricate gold zari border. Rich texture, vibrant colors and traditional craftsmanship. Includes blouse piece.',
      price: 8999, originalPrice: 14999,
      category: "Women's Fashion", brand: 'Nalli',
      images: [
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: true, rating: 4.8, numReviews: 167,
      tags: ['saree', 'silk', 'ethnic', 'womens'],
    },
    {
      name: 'Women\'s Power Blazer Dress',
      description: 'Power dressing redefined. Double-breasted blazer dress with gold buttons. Structured silhouette, perfect for office and business events.',
      price: 3499, originalPrice: 5999,
      category: "Women's Fashion", brand: 'Massimo Dutti',
      images: [
        'https://images.unsplash.com/photo-1548048026-5a1a941d93d3?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&h=500&fit=crop',
      ],
      stock: 25, featured: false, rating: 4.6, numReviews: 89,
      tags: ['blazer', 'dress', 'office', 'womens'],
    },
    {
      name: 'Satin Slip Dress - Champagne',
      description: 'Luxurious satin slip dress with bias cut and lace trim. Effortlessly elegant for date nights, cocktail parties and special occasions.',
      price: 3999, originalPrice: 6499,
      category: "Women's Fashion", brand: 'Reformation',
      images: [
        'https://images.unsplash.com/photo-1566479179817-c0c4a1eb8e8b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: true, rating: 4.7, numReviews: 134,
      tags: ['dress', 'satin', 'slip dress', 'womens'],
    },
    {
      name: 'Women\'s Embroidered Lehenga',
      description: 'Stunning bridal lehenga with heavy embroidery, flared skirt and dupatta. Hand-crafted with mirror work and stone embellishments.',
      price: 15999, originalPrice: 24999,
      category: "Women's Fashion", brand: 'Sabyasachi',
      images: [
        'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=500&fit=crop',
      ],
      stock: 15, featured: true, rating: 4.9, numReviews: 78,
      tags: ['lehenga', 'bridal', 'ethnic', 'womens'],
    },
    {
      name: 'Women\'s Oversized Denim Jacket',
      description: 'Classic oversized denim jacket with distressed details. Versatile wardrobe staple — layer over dresses, pair with jeans or style with skirts.',
      price: 2799, originalPrice: 4499,
      category: "Women's Fashion", brand: "Levi's",
      images: [
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542219550-37153d387c27?w=600&h=500&fit=crop',
      ],
      stock: 40, featured: false, rating: 4.5, numReviews: 156,
      tags: ['jacket', 'denim', 'casual', 'womens'],
    },
    {
      name: 'Ruffle Off-Shoulder Dress',
      description: 'Romantic ruffle off-shoulder dress in soft chiffon. Tiered design with delicate floral embroidery. A dreamy choice for summer events.',
      price: 2299, originalPrice: 3799,
      category: "Women's Fashion", brand: 'Free People',
      images: [
        'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=500&fit=crop',
      ],
      stock: 48, featured: true, rating: 4.6, numReviews: 121,
      tags: ['dress', 'ruffle', 'off-shoulder', 'womens'],
    },
    {
      name: 'Women\'s Emerald Velvet Blazer',
      description: 'Rich velvet blazer in deep emerald green. Single button closure, satin lapels and relaxed fit. The ultimate power piece for any wardrobe.',
      price: 4499, originalPrice: 6999,
      category: "Women's Fashion", brand: 'Zara',
      images: [
        'https://images.unsplash.com/photo-1594938298603-c8148c4b4e41?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=500&fit=crop',
      ],
      stock: 22, featured: false, rating: 4.4, numReviews: 93,
      tags: ['blazer', 'velvet', 'formal', 'womens'],
    },
    {
      name: 'High Waist Palazzo Pants',
      description: 'Elegant wide-leg palazzo pants in premium crepe fabric. High waist design elongates the silhouette. Available in 8 gorgeous colors.',
      price: 1799, originalPrice: 2999,
      category: "Women's Fashion", brand: 'W',
      images: [
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=500&fit=crop',
      ],
      stock: 65, featured: false, rating: 4.5, numReviews: 187,
      tags: ['palazzo', 'pants', 'casual', 'womens'],
    },
    {
      name: 'Women\'s Halter Neck Midi Dress',
      description: 'Sophisticated halter neck dress with plunging back, wrap waist and midi length. Made from fluid crepe for effortless movement and elegance.',
      price: 3299, originalPrice: 5499,
      category: "Women's Fashion", brand: 'ASOS',
      images: [
        'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=500&fit=crop',
      ],
      stock: 38, featured: true, rating: 4.7, numReviews: 109,
      tags: ['dress', 'halter', 'party', 'womens'],
    },
    {
      name: 'Women\'s Floral Kurta Set',
      description: 'Elegant floral print kurta with matching palazzo pants. Soft cotton fabric, perfect for festive occasions and daily wear.',
      price: 2499, originalPrice: 3999,
      category: "Women's Fashion", brand: 'W',
      images: [
        'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: false, rating: 4.4, numReviews: 112,
      tags: ['kurta', 'ethnic', 'womens'],
    },
    {
      name: 'Sexy Backless Sequin Evening Gown',
      description: 'Breathtaking floor-length backless gown with thigh-high slit. Sequined bodice, adjustable straps and dramatic train. A showstopper for every occasion.',
      price: 6999, originalPrice: 11999,
      category: "Women's Fashion", brand: 'Aza Fashion',
      images: [
        'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1566479179817-c0c4a1eb8e8b?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.9, numReviews: 87,
      tags: ['gown', 'evening', 'backless', 'womens', 'formal'],
    },
    {
      name: 'Women\'s Printed Wrap Dress',
      description: 'Flattering wrap-style dress with adjustable tie waist. Playful abstract print, flutter sleeves and V-neckline. Transitions from day to night.',
      price: 1999, originalPrice: 3299,
      category: "Women's Fashion", brand: 'AND',
      images: [
        'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=500&fit=crop',
      ],
      stock: 70, featured: false, rating: 4.5, numReviews: 198,
      tags: ['dress', 'wrap', 'casual', 'womens'],
    },
    {
      name: 'White Cotton Sundress',
      description: 'Crisp white cotton sundress with smocked bodice and tiered skirt. Effortlessly chic for beach days, picnics and summer vacations.',
      price: 1799, originalPrice: 2799,
      category: "Women's Fashion", brand: 'Banana Republic',
      images: [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1494755068851-3b7773cbf68e?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: false, rating: 4.6, numReviews: 142,
      tags: ['dress', 'summer', 'casual', 'womens'],
    },
    {
      name: 'Women\'s Sequin Party Dress',
      description: 'Dazzling all-over sequin mini dress for ultimate glamour. Deep V-neck, sleeveless design and bodycon fit. Own the dance floor every time.',
      price: 3999, originalPrice: 6499,
      category: "Women's Fashion", brand: 'Topshop',
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: true, rating: 4.8, numReviews: 167,
      tags: ['dress', 'sequin', 'party', 'glamour', 'womens'],
    },
    {
      name: 'Women\'s Classic Trench Coat',
      description: 'Classic double-breasted trench coat in camel beige. Storm flap, adjustable belt and water-resistant fabric. A timeless investment piece.',
      price: 7999, originalPrice: 12999,
      category: "Women's Fashion", brand: 'Burberry',
      images: [
        'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=500&fit=crop',
      ],
      stock: 18, featured: false, rating: 4.7, numReviews: 76,
      tags: ['coat', 'trench', 'outerwear', 'womens'],
    },

    // ═══════════════════════════════════════════════════
    // 👔 MEN'S FASHION (8 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Men\'s Premium Slim Fit Suit',
      description: 'Crafted from premium Italian wool blend. Sharp silhouette with slim lapels, ticket pocket and double-vent jacket. Perfect for formal events.',
      price: 8999, originalPrice: 14999,
      category: "Men's Fashion", brand: 'Arrow',
      images: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: true, rating: 4.5, numReviews: 67,
      tags: ['suit', 'formal', 'mens'],
    },
    {
      name: 'Men\'s Leather Biker Jacket',
      description: 'Premium genuine leather biker jacket with quilted shoulders, asymmetric zip and multiple pockets. Timeless rebel style meets modern edge.',
      price: 12999, originalPrice: 18999,
      category: "Men's Fashion", brand: 'Leather Studio',
      images: [
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.7, numReviews: 95,
      tags: ['jacket', 'leather', 'mens'],
    },
    {
      name: 'Men\'s Stretch Slim Chinos',
      description: 'Premium stretch chinos with slim fit and flat front. Versatile style that goes from office to weekend. Available in 6 classic colors.',
      price: 1999, originalPrice: 3499,
      category: "Men's Fashion", brand: 'H&M',
      images: [
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=500&fit=crop',
      ],
      stock: 80, featured: false, rating: 4.4, numReviews: 134,
      tags: ['chinos', 'pants', 'casual', 'mens'],
    },
    {
      name: 'Men\'s Pure Linen Shirt',
      description: 'Breathable pure linen shirt with relaxed collar and roll-up sleeves. Perfect for summer, beach holidays and casual smart looks.',
      price: 1799, originalPrice: 2999,
      category: "Men's Fashion", brand: 'Marks & Spencer',
      images: [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&h=500&fit=crop',
      ],
      stock: 65, featured: false, rating: 4.3, numReviews: 98,
      tags: ['shirt', 'linen', 'casual', 'mens'],
    },
    {
      name: 'Men\'s Oversized Hoodie',
      description: 'Ultra-soft fleece oversized hoodie with kangaroo pocket and drawstring hood. The ultimate cozy essential for lounge days and street style.',
      price: 2299, originalPrice: 3499,
      category: "Men's Fashion", brand: 'H&M',
      images: [
        'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=500&fit=crop',
      ],
      stock: 90, featured: false, rating: 4.6, numReviews: 213,
      tags: ['hoodie', 'casual', 'streetwear', 'mens'],
    },
    {
      name: 'Men\'s Festive Kurta Pajama Set',
      description: 'Elegant cotton silk kurta pajama with subtle thread embroidery at collar. Perfect for festive occasions, pujas and family gatherings.',
      price: 2999, originalPrice: 4499,
      category: "Men's Fashion", brand: 'Manyavar',
      images: [
        'https://images.unsplash.com/photo-1588731234537-8cee6a8b0b5a?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.5, numReviews: 87,
      tags: ['kurta', 'ethnic', 'festive', 'mens'],
    },
    {
      name: 'Men\'s Slim Fit Stretch Jeans',
      description: 'Premium denim slim fit jeans with subtle stretch for all-day comfort. Classic 5-pocket design with modern tapered leg. Authentic wash.',
      price: 2499, originalPrice: 3999,
      category: "Men's Fashion", brand: "Levi's",
      images: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&h=500&fit=crop',
      ],
      stock: 100, featured: false, rating: 4.6, numReviews: 298,
      tags: ['jeans', 'denim', 'casual', 'mens'],
    },
    {
      name: 'Men\'s Oxford Leather Shoes',
      description: 'Handcrafted genuine leather Oxford shoes with Goodyear welt. Sleek cap-toe design and cushioned insole for all-day comfort at formal events.',
      price: 5999, originalPrice: 8999,
      category: "Men's Fashion", brand: 'Clarks',
      images: [
        'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: false, rating: 4.5, numReviews: 76,
      tags: ['shoes', 'formal', 'leather', 'mens'],
    },

    // ═══════════════════════════════════════════════════
    // ⚽ SPORTS (8 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Nike Air Max 270',
      description: 'Iconic Air Max 270 with the tallest Air unit yet. Lightweight mesh upper with foam midsole delivers all-day comfort and street style.',
      price: 10995, originalPrice: 12995,
      category: 'Sports', brand: 'Nike',
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=500&fit=crop',
      ],
      stock: 38, featured: true, rating: 4.6, numReviews: 145,
      tags: ['shoes', 'running', 'nike'],
    },
    {
      name: 'Premium Anti-Slip Yoga Mat',
      description: 'Extra thick 6mm eco-friendly TPE yoga mat with superior grip texture. Ideal for yoga, pilates and HIIT workouts. Lightweight with carry strap.',
      price: 1999, originalPrice: 2999,
      category: 'Sports', brand: 'FitLife',
      images: [
        'https://images.unsplash.com/photo-1601925228008-0c668b9f5fd3?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=500&fit=crop',
      ],
      stock: 60, featured: false, rating: 4.5, numReviews: 78,
      tags: ['yoga', 'fitness', 'mat'],
    },
    {
      name: 'Adidas Ultraboost 23',
      description: 'Responsive running shoes with BOOST midsole. Primeknit+ upper adapts to your foot, Continental rubber outsole for superior grip in all conditions.',
      price: 14999, originalPrice: 17999,
      category: 'Sports', brand: 'Adidas',
      images: [
        'https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.7, numReviews: 189,
      tags: ['shoes', 'running', 'adidas'],
    },
    {
      name: 'Adjustable Dumbbell Set 20kg',
      description: 'Space-saving adjustable dumbbell set with quick-change weight system. Replaces 15 sets of weights. Ideal for home gym and serious workouts.',
      price: 8999, originalPrice: 12999,
      category: 'Sports', brand: 'PowerFit',
      images: [
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1517963628607-235ccdd5476c?w=600&h=500&fit=crop',
      ],
      stock: 25, featured: false, rating: 4.6, numReviews: 112,
      tags: ['dumbbell', 'gym', 'fitness', 'weights'],
    },
    {
      name: 'Resistance Bands Set (5 Levels)',
      description: 'Professional resistance band set with 5 levels (10-50 lbs). Latex-free, includes door anchor, handles and ankle straps. For all fitness levels.',
      price: 1499, originalPrice: 2499,
      category: 'Sports', brand: 'FitBands',
      images: [
        'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&h=500&fit=crop',
      ],
      stock: 80, featured: false, rating: 4.5, numReviews: 234,
      tags: ['resistance bands', 'gym', 'home workout'],
    },
    {
      name: 'Smart Fitness Tracker Band',
      description: 'Track steps, heart rate, sleep, SpO2 and stress levels. 1.47" AMOLED display, 14-day battery, 100+ sport modes and IP68 waterproof.',
      price: 3999, originalPrice: 5999,
      category: 'Sports', brand: 'Xiaomi',
      images: [
        'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: true, rating: 4.5, numReviews: 312,
      tags: ['fitness tracker', 'wearable', 'smartband'],
    },
    {
      name: 'Professional Cricket Bat',
      description: 'English willow Grade 1 cricket bat with premium handle and anti-scuff sheet. Hand-pressed for better performance. Ideal for serious players.',
      price: 5999, originalPrice: 7999,
      category: 'Sports', brand: 'SS Ton',
      images: [
        'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593766788306-28561086694e?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: false, rating: 4.7, numReviews: 89,
      tags: ['cricket', 'bat', 'sports'],
    },
    {
      name: 'Cycling Pro Helmet',
      description: 'Aerodynamic cycling helmet with 18 air vents, MIPS safety technology and magnetic visor. Lightweight 280g. Adjustable retention system.',
      price: 4999, originalPrice: 6999,
      category: 'Sports', brand: 'Trek',
      images: [
        'https://images.unsplash.com/photo-1576858574144-9ae1ebcf5ae5?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: false, rating: 4.4, numReviews: 56,
      tags: ['cycling', 'helmet', 'safety'],
    },

    // ═══════════════════════════════════════════════════
    // 🏠 HOME & LIVING (8 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Instant Pot Duo 7-in-1',
      description: '7-in-1 pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker and warmer. 6-quart capacity for family meals.',
      price: 6999, originalPrice: 9999,
      category: 'Home', brand: 'Instant Pot',
      images: [
        'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop',
      ],
      stock: 22, featured: true, rating: 4.8, numReviews: 203,
      tags: ['kitchen', 'cooking', 'appliance'],
    },
    {
      name: 'Luxury Scented Candle Set (6pcs)',
      description: 'Set of 6 premium soy wax candles — Sandalwood, Rose, Vanilla, Oud, Jasmine and Ocean Breeze. 40-hour burn time each.',
      price: 1499, originalPrice: 2499,
      category: 'Home', brand: 'AromaLux',
      images: [
        'https://images.unsplash.com/photo-1602178506550-2f13a07c25e2?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&h=500&fit=crop',
      ],
      stock: 75, featured: false, rating: 4.7, numReviews: 91,
      tags: ['candle', 'home decor', 'fragrance'],
    },
    {
      name: 'Minimalist LED Desk Lamp',
      description: 'Sleek LED lamp with wireless Qi charging base, touch dimmer and 5 color temperatures. USB-C port. Perfect for home office and study.',
      price: 3499, originalPrice: 4999,
      category: 'Home', brand: 'LumiDesk',
      images: [
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: false, rating: 4.4, numReviews: 56,
      tags: ['lamp', 'desk', 'led', 'home office'],
    },
    {
      name: 'Egyptian Cotton Bedsheet Set',
      description: '400 thread count Egyptian cotton bedsheet set. 1 flat sheet, 1 fitted sheet and 2 pillowcases. Silky smooth, hypoallergenic and durable.',
      price: 2999, originalPrice: 4499,
      category: 'Home', brand: 'Spaces',
      images: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&h=500&fit=crop',
      ],
      stock: 50, featured: false, rating: 4.6, numReviews: 145,
      tags: ['bedsheet', 'cotton', 'bedroom', 'home'],
    },
    {
      name: 'Dyson V15 Detect Vacuum',
      description: 'Cordless vacuum with laser dust detection and LCD screen. HEPA filtration captures 99.99% of particles. Up to 60 mins run time.',
      price: 52900, originalPrice: 59900,
      category: 'Home', brand: 'Dyson',
      images: [
        'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&h=500&fit=crop',
      ],
      stock: 15, featured: true, rating: 4.8, numReviews: 78,
      tags: ['vacuum', 'dyson', 'cleaning', 'home'],
    },
    {
      name: 'Nespresso Vertuo Coffee Machine',
      description: 'Brew barista-quality coffee at home. Centrifusion technology, automatic capsule recognition. One-touch brewing for espresso to large coffee.',
      price: 14999, originalPrice: 18999,
      category: 'Home', brand: 'Nespresso',
      images: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.7, numReviews: 134,
      tags: ['coffee', 'machine', 'kitchen', 'nespresso'],
    },
    {
      name: 'Geometric Hexagonal Wall Mirrors',
      description: 'Set of 3 geometric hexagonal wall mirrors with gold brass frame. Create stunning gallery walls. Easy to hang with included hardware.',
      price: 3999, originalPrice: 5999,
      category: 'Home', brand: 'Urban Ladder',
      images: [
        'https://images.unsplash.com/photo-1493552152660-f915ab47ae9d?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: false, rating: 4.5, numReviews: 67,
      tags: ['mirror', 'decor', 'wall', 'home'],
    },
    {
      name: 'Smart RGB LED Strip Lights 5m',
      description: 'App-controlled RGB LED strip with 16 million colors, voice assistant support and music sync mode. Transform any room instantly.',
      price: 1999, originalPrice: 2999,
      category: 'Home', brand: 'Govee',
      images: [
        'https://images.unsplash.com/photo-1513506003901-1e6a35ea93e4?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop',
      ],
      stock: 90, featured: false, rating: 4.4, numReviews: 213,
      tags: ['led', 'lights', 'smart home', 'rgb'],
    },

    // ═══════════════════════════════════════════════════
    // 💄 BEAUTY (8 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Luxury Perfume Gift Set (5pcs)',
      description: 'Curated collection of 5 premium fragrances — Oud, Amber Rose, Black Musk, Citrus Bloom and Sandalwood. Crystal flacons. The perfect gift.',
      price: 3999, originalPrice: 5999,
      category: 'Beauty', brand: 'Maison Luxe',
      images: [
        'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.8, numReviews: 134,
      tags: ['perfume', 'fragrance', 'gift', 'beauty'],
    },
    {
      name: 'Korean Skincare Glow Kit',
      description: '5-step Korean skincare routine: gentle cleanser, hydrating toner, vitamin C serum, ceramide moisturizer and SPF 50 sunscreen. For all skin types.',
      price: 2799, originalPrice: 4500,
      category: 'Beauty', brand: 'GlowLab',
      images: [
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=500&fit=crop',
      ],
      stock: 50, featured: true, rating: 4.6, numReviews: 167,
      tags: ['skincare', 'beauty', 'glow', 'korean'],
    },
    {
      name: 'MAC Lipstick Collection (6 Shades)',
      description: 'Iconic MAC matte lipstick collection with 6 bestselling shades. Long-wearing formula, rich pigment and moisturizing finish. Includes Ruby Woo and Velvet Teddy.',
      price: 2999, originalPrice: 4200,
      category: 'Beauty', brand: 'MAC',
      images: [
        'https://images.unsplash.com/photo-1586495777744-4e6232bf2f9a?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=600&h=500&fit=crop',
      ],
      stock: 60, featured: false, rating: 4.7, numReviews: 234,
      tags: ['lipstick', 'makeup', 'mac', 'beauty'],
    },
    {
      name: 'Dyson Airwrap Complete Styler',
      description: 'Style and dry hair simultaneously with no extreme heat. 6 attachments for waves, curls, volume and smoothing. Works for all hair types.',
      price: 44900, originalPrice: 49900,
      category: 'Beauty', brand: 'Dyson',
      images: [
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.9, numReviews: 189,
      tags: ['hair styler', 'dyson', 'beauty', 'hair'],
    },
    {
      name: 'Vitamin C Brightening Serum 30ml',
      description: '20% Vitamin C + Hyaluronic Acid + Niacinamide for bright, even-toned skin. Reduces dark spots, fine lines and delivers glass-skin glow in 4 weeks.',
      price: 1299, originalPrice: 1999,
      category: 'Beauty', brand: 'Minimalist',
      images: [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=500&fit=crop',
      ],
      stock: 100, featured: false, rating: 4.6, numReviews: 456,
      tags: ['serum', 'vitamin c', 'skincare', 'beauty'],
    },
    {
      name: 'Professional Makeup Brush Set (15pcs)',
      description: '15-piece professional makeup brush set with synthetic bristles. Includes foundation, contour, highlight, eyeshadow and blending brushes. With storage roll.',
      price: 1499, originalPrice: 2499,
      category: 'Beauty', brand: 'Sigma Beauty',
      images: [
        'https://images.unsplash.com/photo-1567721913486-6585f069b3b3?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=500&fit=crop',
      ],
      stock: 70, featured: false, rating: 4.5, numReviews: 198,
      tags: ['makeup brush', 'beauty', 'makeup'],
    },
    {
      name: 'Hair Growth Redensyl Serum',
      description: 'Clinically proven Redensyl + Procapil + Anagain formula. Reduces hair fall by 80% in 8 weeks, stimulates new growth and strengthens roots from within.',
      price: 999, originalPrice: 1499,
      category: 'Beauty', brand: 'Minimalist',
      images: [
        'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&h=500&fit=crop',
      ],
      stock: 120, featured: false, rating: 4.4, numReviews: 378,
      tags: ['hair serum', 'haircare', 'beauty'],
    },
    {
      name: 'Eyeshadow Palette 24 Shades',
      description: 'Highly pigmented 24-shade palette with matte, shimmer and glitter finishes. Long-lasting, blendable formula. From everyday neutrals to bold smoky looks.',
      price: 1799, originalPrice: 2999,
      category: 'Beauty', brand: 'NYX',
      images: [
        'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=500&fit=crop',
      ],
      stock: 85, featured: false, rating: 4.6, numReviews: 267,
      tags: ['eyeshadow', 'makeup', 'palette', 'beauty'],
    },

    // ═══════════════════════════════════════════════════
    // 🕶️ SUNGLASSES (6 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Ray-Ban Aviator Classic',
      description: 'Iconic gold-frame aviator sunglasses with classic green G-15 lenses. UV400 protection, spring hinges and lightweight metal frame. A timeless style since 1937.',
      price: 9990, originalPrice: 13990,
      category: 'Sunglasses', brand: 'Ray-Ban',
      images: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1511499767150-a4d1c42d5716?w=600&h=500&fit=crop',
      ],
      stock: 40, featured: true, rating: 4.8, numReviews: 312,
      tags: ['sunglasses', 'aviator', 'ray-ban', 'eyewear'],
    },
    {
      name: 'Ray-Ban Wayfarer Sunglasses',
      description: 'The iconic Wayfarer with bold acetate frame and classic B-15 dark lenses. Fits all face shapes. UV400 protection. The most recognizable sunglasses in history.',
      price: 8990, originalPrice: 11990,
      category: 'Sunglasses', brand: 'Ray-Ban',
      images: [
        'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&h=500&fit=crop',
      ],
      stock: 50, featured: true, rating: 4.7, numReviews: 267,
      tags: ['sunglasses', 'wayfarer', 'ray-ban', 'eyewear'],
    },
    {
      name: 'Oakley Holbrook Sunglasses',
      description: 'Sport-performance meets street style. Oakley Holbrook with Plutonite lens for 100% UV protection, stress-resistant O-Matter frame and three-point fit.',
      price: 12990, originalPrice: 16990,
      category: 'Sunglasses', brand: 'Oakley',
      images: [
        'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: false, rating: 4.6, numReviews: 143,
      tags: ['sunglasses', 'oakley', 'sport', 'eyewear'],
    },
    {
      name: `Women's Cat-Eye Sunglasses`,
      description: 'Glamorous oversized cat-eye sunglasses with gold metal frame and gradient brown lenses. UV400 protection. The perfect accessory for beach, brunch and beyond.',
      price: 2499, originalPrice: 3999,
      category: 'Sunglasses', brand: 'Mango',
      images: [
        'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1511499767150-a4d1c42d5716?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: true, rating: 4.5, numReviews: 198,
      tags: ['sunglasses', 'cat-eye', 'womens', 'fashion'],
    },
    {
      name: 'Polarized Sport Sunglasses',
      description: 'Wraparound polarized sport sunglasses with TR90 frame and anti-glare lenses. Ideal for cycling, running and outdoor activities. Comes with hard case.',
      price: 1999, originalPrice: 3499,
      category: 'Sunglasses', brand: 'Decathlon',
      images: [
        'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&h=500&fit=crop',
      ],
      stock: 70, featured: false, rating: 4.4, numReviews: 156,
      tags: ['sunglasses', 'polarized', 'sport', 'outdoor'],
    },
    {
      name: 'Gucci Square Frame Sunglasses',
      description: 'Luxury acetate square-frame sunglasses with signature GG logo on temples. Gradient grey lenses with UV protection. Italian craftsmanship and premium quality.',
      price: 24999, originalPrice: 32000,
      category: 'Sunglasses', brand: 'Gucci',
      images: [
        'https://images.unsplash.com/photo-1576729444572-f3765532f91b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=500&fit=crop',
      ],
      stock: 15, featured: true, rating: 4.9, numReviews: 87,
      tags: ['sunglasses', 'gucci', 'luxury', 'designer'],
    },

    // ═══════════════════════════════════════════════════
    // 👟 SHOES (8 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Nike Air Force 1 White',
      description: 'The legendary Nike Air Force 1 in classic all-white leather. Perforated toe box, Air cushioning and durable rubber outsole. An icon since 1982 — never goes out of style.',
      price: 7995, originalPrice: 9995,
      category: 'Shoes', brand: 'Nike',
      images: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1600185365483-26d0a4ea9834?w=600&h=500&fit=crop',
      ],
      stock: 60, featured: true, rating: 4.8, numReviews: 423,
      tags: ['shoes', 'sneakers', 'nike', 'white', 'casual'],
    },
    {
      name: 'Adidas Stan Smith Sneakers',
      description: 'Clean and classic Stan Smith with premium leather upper, perforated 3-Stripes and green heel tab. Timeless tennis-court style turned everyday staple.',
      price: 6999, originalPrice: 8999,
      category: 'Shoes', brand: 'Adidas',
      images: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.7, numReviews: 356,
      tags: ['shoes', 'sneakers', 'adidas', 'white', 'stan smith'],
    },
    {
      name: `Women's Block Heel Pumps`,
      description: 'Elegant pointed-toe block heel pumps in nude patent leather. 3-inch block heel for comfortable all-day wear. Perfect for office, events and formal occasions.',
      price: 3499, originalPrice: 5999,
      category: 'Shoes', brand: 'Steve Madden',
      images: [
        'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: true, rating: 4.5, numReviews: 189,
      tags: ['shoes', 'heels', 'pumps', 'womens', 'formal'],
    },
    {
      name: `Men's Derby Leather Shoes`,
      description: 'Premium full-grain leather Derby shoes with Goodyear welt construction. Leather lining, cushioned insole and anti-slip rubber outsole. Classic formal footwear.',
      price: 4999, originalPrice: 7999,
      category: 'Shoes', brand: 'Clarks',
      images: [
        'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=500&fit=crop',
      ],
      stock: 30, featured: false, rating: 4.6, numReviews: 134,
      tags: ['shoes', 'derby', 'leather', 'mens', 'formal'],
    },
    {
      name: 'Puma Suede Classic Sneakers',
      description: 'The iconic Puma Suede — a street staple since 1968. Premium suede upper, rubber outsole and the classic Formstrip branding. Available in 6 colorways.',
      price: 5999, originalPrice: 7999,
      category: 'Shoes', brand: 'Puma',
      images: [
        'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&h=500&fit=crop',
      ],
      stock: 50, featured: false, rating: 4.5, numReviews: 212,
      tags: ['shoes', 'sneakers', 'puma', 'suede', 'casual'],
    },
    {
      name: `Women's Strappy Stiletto Heels`,
      description: 'Elegant strappy stiletto sandals with ankle tie-up strap and 4-inch heel. Cushioned footbed and non-slip sole. Perfect for parties, weddings and evenings out.',
      price: 2999, originalPrice: 4999,
      category: 'Shoes', brand: 'Aldo',
      images: [
        'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600&h=500&fit=crop',
      ],
      stock: 40, featured: false, rating: 4.4, numReviews: 167,
      tags: ['shoes', 'stiletto', 'heels', 'womens', 'party'],
    },
    {
      name: 'New Balance 574 Sneakers',
      description: 'A New Balance icon reissued in premium suede and mesh. ENCAP midsole cushioning, rubber outsole and heritage N branding. Lifestyle sneakers with retro flair.',
      price: 8499, originalPrice: 10999,
      category: 'Shoes', brand: 'New Balance',
      images: [
        'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=600&h=500&fit=crop',
      ],
      stock: 38, featured: true, rating: 4.6, numReviews: 245,
      tags: ['shoes', 'sneakers', 'new balance', '574', 'retro'],
    },
    {
      name: 'Dr. Martens 1460 Boots',
      description: 'The original Dr. Martens 1460 in smooth leather with signature yellow stitching, AirWair sole with good-year welt and iconic 8-eyelet lace-up construction.',
      price: 12990, originalPrice: 15990,
      category: 'Shoes', brand: 'Dr. Martens',
      images: [
        'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&h=500&fit=crop',
      ],
      stock: 25, featured: false, rating: 4.7, numReviews: 178,
      tags: ['shoes', 'boots', 'dr martens', 'leather', 'casual'],
    },

    // ═══════════════════════════════════════════════════
    // ⌚ WATCHES (6 products)
    // ═══════════════════════════════════════════════════
    {
      name: 'Rolex Submariner Style Watch',
      description: 'Luxury diver-inspired watch with 300m water resistance, unidirectional bezel and automatic movement. Oyster bracelet in 904L stainless steel. Luminous markers.',
      price: 89990, originalPrice: 109990,
      category: 'Watches', brand: 'Orient',
      images: [
        'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=500&fit=crop',
      ],
      stock: 10, featured: true, rating: 4.9, numReviews: 78,
      tags: ['watch', 'luxury', 'diver', 'automatic', 'steel'],
    },
    {
      name: 'Fossil Gen 6 Smartwatch',
      description: 'Wear OS smartwatch with 1.28" AMOLED display, Snapdragon 4100+ processor, heart rate, SpO2, GPS and 3-day battery. Stainless steel case with leather strap.',
      price: 22995, originalPrice: 29995,
      category: 'Watches', brand: 'Fossil',
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=500&fit=crop',
      ],
      stock: 25, featured: true, rating: 4.6, numReviews: 156,
      tags: ['watch', 'smartwatch', 'fossil', 'wearable'],
    },
    {
      name: 'Casio G-Shock DW-5600',
      description: 'Iconic G-Shock with shock-resistant structure, 200m water resistance, stopwatch, countdown timer, world time and 2-year battery life. The toughest watch ever made.',
      price: 6495, originalPrice: 8495,
      category: 'Watches', brand: 'Casio',
      images: [
        'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600&h=500&fit=crop',
      ],
      stock: 55, featured: false, rating: 4.7, numReviews: 389,
      tags: ['watch', 'casio', 'g-shock', 'sport', 'digital'],
    },
    {
      name: 'Titan Edge Slim Watch',
      description: 'Ultra-slim 6.5mm stainless steel watch with sapphire-coated mineral glass, quartz movement and genuine leather strap. Elegant everyday elegance for men.',
      price: 8995, originalPrice: 11995,
      category: 'Watches', brand: 'Titan',
      images: [
        'https://images.unsplash.com/photo-1526045431048-f857369baa0f?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=500&fit=crop',
      ],
      stock: 35, featured: false, rating: 4.5, numReviews: 223,
      tags: ['watch', 'titan', 'slim', 'formal', 'mens'],
    },
    {
      name: `Women's Rose Gold Watch`,
      description: 'Elegant rose gold case with mother-of-pearl dial and crystal-set bezel. Genuine leather strap in blush pink. Japanese quartz movement. Water resistant 30m.',
      price: 4999, originalPrice: 7999,
      category: 'Watches', brand: 'Daniel Wellington',
      images: [
        'https://images.unsplash.com/photo-1612817284934-b8a73b4b14cb?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=500&fit=crop',
      ],
      stock: 45, featured: true, rating: 4.7, numReviews: 301,
      tags: ['watch', 'rose gold', 'womens', 'elegant', 'fashion'],
    },
    {
      name: 'Seiko 5 Automatic Watch',
      description: 'Japanese automatic with 24-jewel movement, day-date display, 100m water resistance and stainless steel bracelet. Self-winding, no battery ever needed.',
      price: 14990, originalPrice: 18990,
      category: 'Watches', brand: 'Seiko',
      images: [
        'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=500&fit=crop',
        'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&h=500&fit=crop',
      ],
      stock: 20, featured: true, rating: 4.8, numReviews: 267,
      tags: ['watch', 'seiko', 'automatic', 'japanese', 'steel'],
    },

  ]);

  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('📦 Total Products: 82');
  console.log('   📱 Electronics:     12 products');
  console.log('   👗 Women\'s Fashion: 18 products');
  console.log('   👔 Men\'s Fashion:    8 products');
  console.log('   ⚽ Sports:           8 products');
  console.log('   🏠 Home:             8 products');
  console.log('   💄 Beauty:           8 products');
  console.log('   🕶️  Sunglasses:        6 products');
  console.log('   👟 Shoes:             8 products');
  console.log('   ⌚ Watches:           6 products');
  console.log('');
  console.log('👤 Admin:  admin@intellishop.com  / admin123');
  console.log('👤 User 1: divyam@example.com     / user123');
  console.log('👤 User 2: priya@example.com      / priya123');
  console.log('👤 User 3: rahul@example.com      / rahul123');
  mongoose.disconnect();
}

seed().catch(console.error);
