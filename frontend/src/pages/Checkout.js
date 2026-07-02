import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, logActivity } from '../utils/api';
import { toast } from 'react-toastify';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const shipping = totalPrice > 500 ? 0 : 50;
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shipping + tax;

  const handleOrder = async () => {
    setLoading(true);
    try {
      const orderData = {
        items: cart.map(i => ({ product: i.product, name: i.name, image: i.image, price: i.price, quantity: i.quantity })),
        shippingAddress: address,
        paymentMethod,
      };
      const res = await createOrder(orderData);

//  Track PURCHASE activity for recommendations
if (user?._id) {
  await Promise.all(
    cart.map(item =>
      logActivity({
        userId: user._id,
        productId: item.product,
        action: 'purchase'
      }).catch(() => {})
    )
  );
}

clearCart();
toast.success('Order placed successfully! 🎉');
navigate(`/orders/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error placing order');
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: 900 }}>
      <h1 style={styles.title}>Checkout</h1>

      {/* Steps */}
      <div style={styles.steps}>
        {['Shipping', 'Payment', 'Review'].map((s, i) => (
          <div key={s} style={styles.step}>
            <div style={styles.stepNum(step >= i + 1)}>{i + 1}</div>
            <span style={styles.stepLabel(step >= i + 1)}>{s}</span>
          </div>
        ))}
      </div>

      <div style={styles.layout}>
        <div style={{ flex: 1 }}>
          {step === 1 && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Shipping Address</h3>
              <div style={styles.formGrid}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={styles.label}>Street Address</label>
                  <input value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} placeholder="123 Main Street" required />
                </div>
                <div>
                  <label style={styles.label}>City</label>
                  <input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="Mumbai" required />
                </div>
                <div>
                  <label style={styles.label}>State</label>
                  <input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="Maharashtra" required />
                </div>
                <div>
                  <label style={styles.label}>ZIP Code</label>
                  <input value={address.zipCode} onChange={e => setAddress({ ...address, zipCode: e.target.value })} placeholder="400001" required />
                </div>
                <div>
                  <label style={styles.label}>Country</label>
                  <input value={address.country} onChange={e => setAddress({ ...address, country: e.target.value })} placeholder="India" />
                </div>
              </div>
              <button className="btn-primary" style={{ padding: '12px 32px' }}
                onClick={() => { if (Object.values(address).every(v => v)) setStep(2); else toast.error('Fill all fields'); }}>
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Payment Method</h3>
              {[['COD', '💵', 'Cash on Delivery', 'Pay when your order arrives'], ['Card', '💳', 'Credit / Debit Card', 'Secure card payment'], ['UPI', '📱', 'UPI Payment', 'Pay via UPI apps']].map(([val, icon, label, desc]) => (
                <div key={val} style={styles.payOption(paymentMethod === val)} onClick={() => setPaymentMethod(val)}>
                  <span style={{ fontSize: 24 }}>{icon}</span>
                  <div>
                    <strong>{label}</strong>
                    <p style={{ fontSize: 12, color: '#999', marginTop: 2 }}>{desc}</p>
                  </div>
                  <div style={styles.radio(paymentMethod === val)} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn-secondary" style={{ padding: '12px 24px' }} onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" style={{ padding: '12px 32px' }} onClick={() => setStep(3)}>Continue →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Review Order</h3>
              {cart.map(item => (
                <div key={item.product} style={styles.reviewItem}>
                  <img src={item.image || `https://placehold.co/50x50/1a1a2e/white?text=${item.name[0]}`} alt={item.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8 }} />
                  <span style={{ flex: 1, fontWeight: 500 }}>{item.name}</span>
                  <span style={{ color: '#999' }}>x{item.quantity}</span>
                  <span style={{ fontWeight: 700 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                <button className="btn-secondary" style={{ padding: '12px 24px' }} onClick={() => setStep(2)}>← Back</button>
                <button className="btn-primary" style={{ padding: '12px 32px', flex: 1, justifyContent: 'center' }} onClick={handleOrder} disabled={loading}>
                  {loading ? 'Placing Order...' : '✅ Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div style={styles.summary}>
          <h3 style={{ marginBottom: 16, fontFamily: "'Playfair Display', serif" }}>Summary</h3>
          <div style={styles.summaryRow}><span>Items ({cart.length})</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <div style={styles.summaryRow}><span>Shipping</span><span style={{ color: shipping === 0 ? '#22c55e' : 'inherit' }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
          <div style={styles.summaryRow}><span>GST</span><span>₹{tax}</span></div>
          <div style={styles.totalRow}><span>Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
          <p style={{ fontSize: 12, color: '#999', marginTop: 8 }}>Payment: {paymentMethod}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  title: { fontSize: 28, fontFamily: "'Playfair Display', serif", marginBottom: 32 },
  steps: { display: 'flex', alignItems: 'center', gap: 0, marginBottom: 40 },
  step: { display: 'flex', alignItems: 'center', gap: 10, flex: 1 },
  stepNum: (active) => ({ width: 32, height: 32, borderRadius: '50%', background: active ? '#e94560' : '#e0e0e0', color: active ? 'white' : '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }),
  stepLabel: (active) => ({ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? '#1a1a1a' : '#999' }),
  layout: { display: 'flex', gap: 32, alignItems: 'flex-start' },
  card: { background: 'white', borderRadius: 12, padding: 28, boxShadow: '0 2px 20px rgba(0,0,0,0.06)', marginBottom: 24 },
  cardTitle: { fontSize: 18, fontWeight: 700, marginBottom: 20, fontFamily: "'Playfair Display', serif" },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  payOption: (active) => ({ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 10, border: `2px solid ${active ? '#e94560' : '#eee'}`, cursor: 'pointer', marginBottom: 12, background: active ? '#fff0f3' : 'white', transition: 'all 0.2s' }),
  radio: (active) => ({ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', border: `2px solid ${active ? '#e94560' : '#ccc'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: active ? '#e94560' : 'white', flexShrink: 0 }),
  reviewItem: { display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: '1px solid #f0f0f0', marginBottom: 12 },
  summary: { width: 260, background: 'white', borderRadius: 12, padding: 20, boxShadow: '0 2px 20px rgba(0,0,0,0.06)', flexShrink: 0, position: 'sticky', top: 80 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14, color: '#555' },
  totalRow: { display: 'flex', justifyContent: 'space-between', paddingTop: 10, borderTop: '2px solid #eee', fontWeight: 700, fontSize: 16 },
};
