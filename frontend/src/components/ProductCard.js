import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (product.stock === 0) return toast.error('Out of stock');
    addToCart(product);
    toast.success('Added to cart! 🛒');
  };

  return (
    <Link to={`/products/${product._id}`} style={{ display: 'block' }}>
      <div style={styles.card} className="product-card">
        <div style={styles.imageWrap}>
          <img
            src={product.images?.[0] || `https://placehold.co/400x300/1a1a2e/white?text=${encodeURIComponent(product.name)}`}
            alt={product.name}
            style={styles.image}
            onError={e => { e.target.src = `https://placehold.co/400x300/1a1a2e/white?text=${encodeURIComponent(product.name)}`; }}
          />
          {discount > 0 && <span style={styles.discount}>-{discount}%</span>}
          {product.stock === 0 && <span style={styles.outOfStock}>Out of Stock</span>}
          {product.featured && <span style={styles.featured}>⭐ Featured</span>}
        </div>
        <div style={styles.body}>
          <p style={styles.category}>{product.category}</p>
          <h3 style={styles.name}>{product.name}</h3>
          <div style={styles.ratingRow}>
            <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span style={styles.reviews}>({product.numReviews})</span>
          </div>
          <div style={styles.priceRow}>
            <div>
              <span style={styles.price}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <button className="btn-primary" style={{ padding: '8px 14px', fontSize: 12 }} onClick={handleAdd}>
              + Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

const styles = {
  card: {
    background: 'white', borderRadius: 12, overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  imageWrap: { position: 'relative', overflow: 'hidden', height: 220 },
  image: { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' },
  discount: {
    position: 'absolute', top: 10, left: 10, background: '#e94560', color: 'white',
    padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700,
  },
  outOfStock: {
    position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.6)', color: 'white',
    padding: '3px 8px', borderRadius: 6, fontSize: 11,
  },
  featured: {
    position: 'absolute', bottom: 10, left: 10, background: '#f0a500', color: 'white',
    padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600,
  },
  body: { padding: '14px 16px' },
  category: { fontSize: 11, color: '#e94560', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600, marginBottom: 4 },
  name: { fontSize: 15, fontWeight: 600, fontFamily: "'Playfair Display', serif", marginBottom: 6, color: '#1a1a1a', lineHeight: 1.3 },
  ratingRow: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 },
  reviews: { fontSize: 12, color: '#999' },
  priceRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontSize: 17, fontWeight: 700, color: '#1a1a2e' },
  originalPrice: { fontSize: 12, color: '#999', textDecoration: 'line-through', marginLeft: 6 },
};
