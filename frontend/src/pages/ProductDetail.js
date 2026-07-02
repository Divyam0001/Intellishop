import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API, { getProduct, addReview, getRecommendations } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`, {
        headers: { 'x-user-id': user?._id }
      });
      setProduct(res.data);

      // 🔥 Fetch recommendations after product loads
      if (user?._id) {
        const rec = await getRecommendations(user._id);
        setRecommendations(rec.data);
      }

    } catch {
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  fetchProduct();
}, [id, user]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success('Added to cart! 🛒');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to review');
    setSubmitting(true);
    try {
      await addReview(id, review);
      toast.success('Review added!');
      const r = await getProduct(id);
      setProduct(r.data);
      setReview({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error adding review');
    }
    setSubmitting(false);
  };

  if (loading) return <p className="page-loader">Loading...</p>;
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={styles.grid}>
        {/* Images */}
        <div>
          <div style={styles.mainImg}>
            <img
              src={product.images?.[activeImg] || `https://placehold.co/600x500/1a1a2e/white?text=${encodeURIComponent(product.name)}`}
              alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => { e.target.src = `https://placehold.co/600x500/1a1a2e/white?text=${encodeURIComponent(product.name)}`; }}
            />
          </div>
          {product.images?.length > 1 && (
            <div style={styles.thumbs}>
              {product.images.map((img, i) => (
                <img key={i} src={img} alt="" style={styles.thumb(activeImg === i)} onClick={() => setActiveImg(i)} />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span style={{ color: '#999', fontSize: 13 }}>({product.numReviews} reviews)</span>
          </div>
          <div style={styles.priceRow}>
            <span style={styles.price}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <><span style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
                <span style={styles.discountBadge}>-{discount}% OFF</span></>
            )}
          </div>
          <p style={styles.desc}>{product.description}</p>
          <div style={styles.meta}>
            <span style={styles.metaItem}><b>Brand:</b> {product.brand || 'N/A'}</span>
            <span style={styles.metaItem}>
              <b>Status:</b>{' '}
              <span style={{ color: product.stock > 0 ? '#22c55e' : '#e94560' }}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </span>
          </div>
          {product.stock > 0 && (
            <div style={styles.qtyRow}>
              <button style={styles.qtyBtn} onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span style={styles.qty}>{qty}</span>
              <button style={styles.qtyBtn} onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
            </div>
          )}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button className="btn-primary" style={{ flex: 1, padding: '14px', fontSize: 15 }} onClick={handleAddToCart} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
            </button>
            <button className="btn-secondary" style={{ flex: 1, padding: '14px', fontSize: 15 }} onClick={() => { handleAddToCart(); navigate('/cart'); }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
      {/* Recommended Products */}
{recommendations.length > 0 && (
  <div style={{ marginTop: 60 }}>
    <h2 style={{ marginBottom: 20 }}>Recommended for You</h2>
    <div className="grid-4">
      {recommendations.map(p => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  </div>
)}

      {/* Reviews */}
      <div style={styles.reviewSection}>
        <h2 style={styles.reviewTitle}>Customer Reviews ({product.numReviews})</h2>
        {product.reviews?.length > 0 ? (
          <div style={{ marginBottom: 32 }}>
            {product.reviews.map(r => (
              <div key={r._id} style={styles.reviewCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <strong>{r.name}</strong>
                  <span className="stars" style={{ fontSize: 12 }}>{'★'.repeat(r.rating)}</span>
                </div>
                <p style={{ color: '#555', fontSize: 14 }}>{r.comment}</p>
              </div>
            ))}
          </div>
        ) : <p style={{ color: '#999', marginBottom: 24 }}>No reviews yet. Be the first!</p>}

        {user && (
          <form onSubmit={handleReview} style={styles.reviewForm}>
            <h3 style={{ marginBottom: 16, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Write a Review</h3>
            <select value={review.rating} onChange={e => setReview({ ...review, rating: Number(e.target.value) })} style={{ width: 150, marginBottom: 12 }}>
              {[5,4,3,2,1].map(n => <option key={n} value={n}>{'★'.repeat(n)} {n} Stars</option>)}
            </select>
            <textarea rows={3} placeholder="Share your experience..." value={review.comment} onChange={e => setReview({ ...review, comment: e.target.value })} required style={{ display: 'block', width: '100%', marginBottom: 12, resize: 'vertical' }} />
            <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Review'}</button>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 48 },
  mainImg: { borderRadius: 12, overflow: 'hidden', height: 420, background: '#f5f5f5' },
  thumbs: { display: 'flex', gap: 8, marginTop: 12 },
  thumb: (active) => ({ width: 70, height: 70, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: active ? '2px solid #e94560' : '2px solid transparent' }),
  category: { color: '#e94560', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 },
  name: { fontSize: 28, fontFamily: "'Playfair Display', serif", margin: '8px 0 12px' },
  priceRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
  price: { fontSize: 28, fontWeight: 700, color: '#1a1a2e' },
  originalPrice: { fontSize: 16, color: '#999', textDecoration: 'line-through' },
  discountBadge: { background: '#fff0f3', color: '#e94560', padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700 },
  desc: { color: '#555', lineHeight: 1.7, marginBottom: 16, fontSize: 14 },
  meta: { display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 },
  metaItem: { fontSize: 13, color: '#666' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
  qtyBtn: { width: 36, height: 36, borderRadius: 8, border: '1.5px solid #ddd', background: 'white', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  qty: { fontSize: 16, fontWeight: 700, minWidth: 24, textAlign: 'center' },
  reviewSection: { borderTop: '1px solid #eee', paddingTop: 40 },
  reviewTitle: { fontSize: 22, fontFamily: "'Playfair Display', serif", marginBottom: 24 },
  reviewCard: { background: '#fafafa', borderRadius: 10, padding: '16px 20px', marginBottom: 12 },
  reviewForm: { background: '#f8f8fc', borderRadius: 12, padding: 24 },
};
