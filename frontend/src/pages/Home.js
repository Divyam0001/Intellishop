import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProducts, getCategories } from '../utils/api';
import ProductCard from '../components/ProductCard';

const CATEGORY_ICONS = {
  'Electronics': '📱', 'Women\'s Fashion': '👗', 'Men\'s Fashion': '👔',
  'Home': '🏠', 'Books': '📚', 'Sports': '⚽', 'Beauty': '💄', 'Toys': '🧸', 'Food': '🍕',
};

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&h=600&fit=crop',
    tag: 'New Collection 2025',
    title: 'Discover Premium\nFashion for You',
    subtitle: 'Shop the latest trends in women\'s and men\'s fashion with exclusive deals.',
    btn: 'Shop Fashion',
    link: "/products?category=Women's Fashion",
    accent: '#e94560',
  },
  {
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1400&h=600&fit=crop&q=90',
    tag: "🌸 Summer Romance",
    title: 'Floral Maxi Dress\nVibes',
    subtitle: 'Gorgeous flowing maxi with vibrant floral print, V-neckline & side slit. Perfect for beach days & brunches.',
    btn: "Shop Maxi Dresses",
    btn2: "Summer Edit",
    link: "/products?category=Women's Fashion",
    accent: '#e94560',
    badge: '⭐ 4.6 · 178 Reviews',
    offer: '37% OFF · ₹2,499',
  },
  {
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&h=600&fit=crop',
    tag: "Women's Fashion",
    title: 'Elegance Meets\nModern Style',
    subtitle: 'From stunning evening gowns to chic everyday wear — find your perfect look.',
    btn: "Shop Women's",
    link: "/products?category=Women's Fashion",
    accent: '#c026d3',
  },
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&h=600&fit=crop',
    tag: 'Trending Now',
    title: 'Party Dresses\nThat Steal the Show',
    subtitle: 'Sequins, bodycon, backless gowns — dress to impress at every occasion.',
    btn: 'Shop Dresses',
    link: "/products?category=Women's Fashion",
    accent: '#e94560',
  },
  {
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1400&h=600&fit=crop',
    tag: 'Top Electronics',
    title: 'Latest Gadgets\n& Tech Deals',
    subtitle: 'Get the newest smartphones, laptops and gadgets at unbeatable prices.',
    btn: 'Shop Electronics',
    link: '/products?category=Electronics',
    accent: '#3b82f6',
  },
  {
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1400&h=600&fit=crop',
    tag: 'Apple Collection',
    title: 'MacBook, iPhone\n& Apple Watch',
    subtitle: 'The complete Apple ecosystem — premium performance for work and play.',
    btn: 'Shop Apple',
    link: '/products?category=Electronics',
    accent: '#6366f1',
  },
  {
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1400&h=600&fit=crop',
    tag: 'Big Screen Experience',
    title: 'Sony 4K OLED\nCinema at Home',
    subtitle: 'Stunning OLED visuals, Dolby Atmos sound — transform your living room.',
    btn: 'Shop TVs',
    link: '/products?category=Electronics',
    accent: '#0ea5e9',
  },
  {
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1400&h=600&fit=crop',
    tag: 'Beauty & Skincare',
    title: 'Glow Up with\nPremium Beauty',
    subtitle: 'Luxury skincare, makeup and fragrances curated just for you.',
    btn: 'Shop Beauty',
    link: '/products?category=Beauty',
    accent: '#f472b6',
  },
  {
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&h=600&fit=crop',
    tag: 'Sports & Fitness',
    title: 'Gear Up for\nYour Best Performance',
    subtitle: 'Premium sports shoes, equipment and fitness gear for champions.',
    btn: 'Shop Sports',
    link: '/products?category=Sports',
    accent: '#22c55e',
  },
  {
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&h=600&fit=crop',
    tag: 'Home & Living',
    title: 'Transform Your\nHome into a Haven',
    subtitle: 'Stylish furniture, decor and appliances to elevate every room.',
    btn: 'Shop Home',
    link: '/products?category=Home',
    accent: '#f0a500',
  },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    Promise.all([getFeaturedProducts(), getCategories()])
      .then(([fp, cp]) => { setFeatured(fp.data); setCategories(cp.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const goTo = useCallback((index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const prev = () => goTo(current === 0 ? SLIDES.length - 1 : current - 1);
  const next = useCallback(() => goTo(current === SLIDES.length - 1 ? 0 : current + 1), [current, goTo]);

  // Auto-play every 4 seconds
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = SLIDES[current];

  return (
    <div>
      {/* ── HERO CAROUSEL ─────────────────────────────── */}
      <section style={styles.carousel}>

        {/* Background Image */}
        <div style={{ ...styles.carouselBg, backgroundImage: `url(${slide.image})` }} />
        {/* Dark overlay */}
        <div style={styles.overlay} />

        {/* Content */}
        <div className="container" style={styles.carouselContent}>
          <div style={styles.slideText}>
            <span style={{ ...styles.heroTag, background: slide.accent }}>
              {slide.tag}
            </span>
            <h1 style={styles.heroTitle}>
              {slide.title.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </h1>
            <p style={styles.heroSub}>{slide.subtitle}</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to={slide.link} style={{ ...styles.heroBtn, background: slide.accent }}>
                {slide.btn} →
              </Link>
              <Link to="/products" style={styles.heroBtnOutline}>
                View All
              </Link>
            </div>
            <div style={styles.stats}>
              {[['62+', 'Products'], ['50K+', 'Happy Customers'], ['Free', 'Delivery over ₹500']].map(([num, label]) => (
                <div key={label} style={styles.stat}>
                  <span style={{ ...styles.statNum, color: slide.accent }}>{num}</span>
                  <span style={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button style={{ ...styles.arrow, left: 20 }} onClick={prev}>‹</button>
        <button style={{ ...styles.arrow, right: 20 }} onClick={next}>›</button>

        {/* Dot Indicators */}
        <div style={styles.dots}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              style={{ ...styles.dot, ...(i === current ? { ...styles.dotActive, background: slide.accent } : {}) }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div style={styles.counter}>
          {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────── */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Shop by Category</h2>
            <Link to="/products" style={styles.viewAll}>View All →</Link>
          </div>
          <div style={styles.categoriesGrid}>
            {categories.slice(0, 8).map(cat => (
              <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`} style={styles.catCard}>
                <span style={styles.catIcon}>{CATEGORY_ICONS[cat] || '🏷️'}</span>
                <span style={styles.catName}>{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────────── */}
      <section style={{ ...styles.section, background: '#f8f8fc' }}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Featured Products</h2>
            <Link to="/products" style={styles.viewAll}>View All →</Link>
          </div>
          {loading ? (
            <p className="page-loader">Loading products...</p>
          ) : featured.length > 0 ? (
            <div className="grid-4">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <div style={styles.emptyState}>
              <p style={{ fontSize: 48 }}>🛍️</p>
              <h3>No featured products yet</h3>
              <p>Add products from the admin panel to see them here.</p>
              <Link to="/products" className="btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Browse All Products</Link>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURES BANNER ───────────────────────────── */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.featuresGrid}>
            {[
              { icon: '🚚', title: 'Free Delivery', desc: 'On orders over ₹500' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
              { icon: '💬', title: '24/7 Support', desc: 'Always here to help' },
            ].map(f => (
              <div key={f.title} style={styles.featureCard}>
                <span style={styles.featureIcon}>{f.icon}</span>
                <div>
                  <h4 style={styles.featureTitle}>{f.title}</h4>
                  <p style={styles.featureDesc}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  // ── Carousel ──
  carousel: {
    position: 'relative', height: 560, overflow: 'hidden',
    display: 'flex', alignItems: 'center',
  },
  carouselBg: {
    position: 'absolute', inset: 0,
    backgroundSize: 'cover', backgroundPosition: 'center',
    transition: 'background-image 0.6s ease-in-out',
  },
  overlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)',
  },
  carouselContent: {
    position: 'relative', zIndex: 2, color: 'white',
  },
  slideText: { maxWidth: 560 },
  heroTag: {
    display: 'inline-block', color: 'white', padding: '6px 16px',
    borderRadius: 20, fontSize: 11, fontWeight: 700,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16,
  },
  heroTitle: {
    fontSize: 52, fontWeight: 700, lineHeight: 1.15,
    fontFamily: "'Playfair Display', serif", marginBottom: 16, color: 'white',
  },
  heroSub: {
    fontSize: 16, color: 'rgba(255,255,255,0.8)',
    marginBottom: 28, lineHeight: 1.7, maxWidth: 440,
  },
  heroBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    color: 'white', padding: '13px 28px', borderRadius: 8,
    fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer',
    transition: 'all 0.3s ease', textDecoration: 'none',
  },
  heroBtnOutline: {
    display: 'inline-flex', alignItems: 'center',
    color: 'white', padding: '13px 28px', borderRadius: 8,
    fontWeight: 600, fontSize: 14, border: '2px solid rgba(255,255,255,0.6)',
    cursor: 'pointer', transition: 'all 0.3s ease', textDecoration: 'none',
    background: 'transparent',
  },
  stats: { display: 'flex', gap: 36, marginTop: 36, flexWrap: 'wrap' },
  stat: { display: 'flex', flexDirection: 'column' },
  statNum: { fontSize: 22, fontWeight: 800 },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  // Arrows
  arrow: {
    position: 'absolute', top: '50%', transform: 'translateY(-50%)',
    background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)',
    border: '1px solid rgba(255,255,255,0.3)', color: 'white',
    width: 48, height: 48, borderRadius: '50%', fontSize: 26,
    cursor: 'pointer', zIndex: 3, display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  // Dots
  dots: {
    position: 'absolute', bottom: 24, left: '50%',
    transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 3,
  },
  dot: {
    width: 8, height: 8, borderRadius: '50%',
    background: 'rgba(255,255,255,0.4)', border: 'none',
    cursor: 'pointer', transition: 'all 0.3s ease', padding: 0,
  },
  dotActive: {
    width: 24, borderRadius: 4,
  },
  counter: {
    position: 'absolute', bottom: 28, right: 28,
    color: 'rgba(255,255,255,0.6)', fontSize: 12,
    fontWeight: 600, letterSpacing: 2, zIndex: 3,
  },
  // ── Rest ──
  section: { padding: '60px 0' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  sectionTitle: { fontSize: 28, fontWeight: 700, fontFamily: "'Playfair Display', serif" },
  viewAll: { color: '#e94560', fontSize: 14, fontWeight: 600 },
  categoriesGrid: { display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 16 },
  catCard: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
    padding: '20px 12px', background: 'white', borderRadius: 12,
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'all 0.3s ease', cursor: 'pointer',
  },
  catIcon: { fontSize: 28 },
  catName: { fontSize: 12, fontWeight: 600, color: '#333', textAlign: 'center' },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 },
  featureCard: {
    display: 'flex', alignItems: 'center', gap: 16,
    padding: 24, background: 'white', borderRadius: 12,
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  featureIcon: { fontSize: 32 },
  featureTitle: { fontWeight: 600, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" },
  featureDesc: { fontSize: 12, color: '#999' },
  emptyState: { textAlign: 'center', padding: '60px 20px', color: '#666' },
};
