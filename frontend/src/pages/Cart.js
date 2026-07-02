import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shipping = totalPrice > 500 ? 0 : 50;
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shipping + tax;

  if (cart.length === 0) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <p style={{ fontSize: 64 }}>🛒</p>
      <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>Your cart is empty</h2>
      <p style={{ color: '#999', marginBottom: 24 }}>Add some products to get started</p>
      <Link to="/products" className="btn-primary">Start Shopping</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={styles.header}>
        <h1 style={styles.title}>Shopping Cart ({cart.length} items)</h1>
        <button style={{ color: '#e94560', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }} onClick={clearCart}>Clear Cart</button>
      </div>

      <div style={styles.layout}>
        <div style={{ flex: 1 }}>
          {cart.map(item => (
            <div key={item.product} style={styles.item}>
              <img
                src={item.image || `https://placehold.co/80x80/1a1a2e/white?text=${encodeURIComponent(item.name)}`}
                alt={item.name} style={styles.itemImg}
                onError={e => { e.target.src = `https://placehold.co/80x80/1a1a2e/white?text=${encodeURIComponent(item.name)}`; }}
              />
              <div style={{ flex: 1 }}>
                <Link to={`/products/${item.product}`} style={styles.itemName}>{item.name}</Link>
                <p style={styles.itemPrice}>₹{item.price.toLocaleString()}</p>
              </div>
              <div style={styles.qtyControl}>
                <button style={styles.qtyBtn} onClick={() => updateQuantity(item.product, item.quantity - 1)}>-</button>
                <span style={styles.qtyNum}>{item.quantity}</span>
                <button style={styles.qtyBtn} onClick={() => updateQuantity(item.product, Math.min(item.stock, item.quantity + 1))}>+</button>
              </div>
              <div style={{ textAlign: 'right', minWidth: 100 }}>
                <p style={styles.subtotal}>₹{(item.price * item.quantity).toLocaleString()}</p>
                <button style={styles.removeBtn} onClick={() => removeFromCart(item.product)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Order Summary</h3>
          <div style={styles.summaryRow}>
            <span>Subtotal</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span style={{ color: shipping === 0 ? '#22c55e' : 'inherit' }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>GST (18%)</span>
            <span>₹{tax.toLocaleString()}</span>
          </div>
          {shipping > 0 && <p style={styles.freeShippingNote}>Add ₹{(500 - totalPrice).toLocaleString()} more for free shipping!</p>}
          <div style={styles.totalRow}>
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString()}</span>
          </div>
          <button
            className="btn-primary"
            style={{ width: '100%', padding: 14, fontSize: 15, justifyContent: 'center' }}
            onClick={() => user ? navigate('/checkout') : navigate('/login')}
          >
            {user ? 'Proceed to Checkout →' : 'Login to Checkout'}
          </button>
          <Link to="/products" style={styles.continueShopping}>← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  title: { fontSize: 28, fontFamily: "'Playfair Display', serif" },
  layout: { display: 'flex', gap: 32, alignItems: 'flex-start' },
  item: { display: 'flex', alignItems: 'center', gap: 16, padding: '20px 0', borderBottom: '1px solid #eee' },
  itemImg: { width: 80, height: 80, objectFit: 'cover', borderRadius: 10 },
  itemName: { fontWeight: 600, fontSize: 15, marginBottom: 4, display: 'block' },
  itemPrice: { color: '#e94560', fontWeight: 600 },
  qtyControl: { display: 'flex', alignItems: 'center', gap: 10, border: '1.5px solid #ddd', borderRadius: 8, padding: '4px 10px' },
  qtyBtn: { background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#333', lineHeight: 1 },
  qtyNum: { fontWeight: 700, minWidth: 20, textAlign: 'center' },
  subtotal: { fontWeight: 700, fontSize: 16, marginBottom: 4 },
  removeBtn: { color: '#e94560', background: 'none', border: 'none', cursor: 'pointer', fontSize: 12 },
  summary: { width: 300, flexShrink: 0, background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 20px rgba(0,0,0,0.08)', position: 'sticky', top: 80 },
  summaryTitle: { fontSize: 18, fontWeight: 700, marginBottom: 20, fontFamily: "'Playfair Display', serif" },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14, color: '#555' },
  freeShippingNote: { fontSize: 12, color: '#f0a500', background: '#fffbeb', padding: '6px 10px', borderRadius: 6, marginBottom: 12 },
  totalRow: { display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '2px solid #eee', fontWeight: 700, fontSize: 17, marginBottom: 20 },
  continueShopping: { display: 'block', textAlign: 'center', marginTop: 12, color: '#999', fontSize: 13 },
};
