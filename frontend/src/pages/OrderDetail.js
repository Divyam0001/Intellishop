import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../utils/api';

const STATUS_STEPS = ['processing', 'confirmed', 'shipped', 'delivered'];
const STATUS_COLORS = { processing: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#e94560' };

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then(r => setOrder(r.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="page-loader">Loading order...</p>;
  if (!order) return <p style={{ textAlign: 'center', padding: 80, color: '#999' }}>Order not found</p>;

  const stepIdx = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: 800 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 4 }}>Order Details</h1>
          <p style={{ color: '#999', fontSize: 13 }}>#{order._id.slice(-8).toUpperCase()} • {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
        <Link to="/orders" style={{ color: '#e94560', fontSize: 14 }}>← My Orders</Link>
      </div>

      {/* Status Tracker */}
      {order.orderStatus !== 'cancelled' && (
        <div style={styles.tracker}>
          {STATUS_STEPS.map((step, i) => (
            <div key={step} style={styles.trackerStep}>
              <div style={styles.trackerDot(i <= stepIdx)}>
                {i < stepIdx ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 11, textTransform: 'capitalize', color: i <= stepIdx ? '#1a1a1a' : '#999', fontWeight: i === stepIdx ? 700 : 400 }}>{step}</span>
              {i < STATUS_STEPS.length - 1 && <div style={styles.trackerLine(i < stepIdx)} />}
            </div>
          ))}
        </div>
      )}
      {order.orderStatus === 'cancelled' && (
        <div style={{ background: '#fff0f3', borderRadius: 10, padding: '12px 20px', marginBottom: 24, color: '#e94560', fontWeight: 600 }}>❌ This order has been cancelled</div>
      )}

      {/* Items */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Items Ordered</h3>
        {order.items.map((item, i) => (
          <div key={i} style={styles.item}>
            <img src={item.image || `https://placehold.co/60x60/1a1a2e/white?text=${item.name[0]}`} alt={item.name} style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover' }} />
            <span style={{ flex: 1, fontWeight: 500 }}>{item.name}</span>
            <span style={{ color: '#999' }}>× {item.quantity}</span>
            <span style={{ fontWeight: 700 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div style={styles.bottomGrid}>
        {/* Shipping */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Shipping Address</h3>
          <p style={styles.infoText}>{order.shippingAddress.street}</p>
          <p style={styles.infoText}>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
          <p style={styles.infoText}>{order.shippingAddress.country}</p>
        </div>

        {/* Summary */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Payment Summary</h3>
          <div style={styles.summaryRow}><span>Subtotal</span><span>₹{order.itemsPrice?.toLocaleString()}</span></div>
          <div style={styles.summaryRow}><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span></div>
          <div style={styles.summaryRow}><span>GST</span><span>₹{order.taxPrice?.toLocaleString()}</span></div>
          <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: 16, borderTop: '1.5px solid #eee', paddingTop: 10 }}><span>Total</span><span>₹{order.totalPrice?.toLocaleString()}</span></div>
          <p style={{ fontSize: 12, color: '#999', marginTop: 8 }}>Payment: {order.paymentMethod}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  tracker: { display: 'flex', alignItems: 'flex-start', marginBottom: 32, background: 'white', borderRadius: 12, padding: '24px 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', position: 'relative' },
  trackerStep: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1, position: 'relative' },
  trackerDot: (active) => ({ width: 32, height: 32, borderRadius: '50%', background: active ? '#e94560' : '#e0e0e0', color: active ? 'white' : '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, zIndex: 1 }),
  trackerLine: (active) => ({ position: 'absolute', top: 16, left: '50%', width: '100%', height: 2, background: active ? '#e94560' : '#e0e0e0', zIndex: 0 }),
  section: { background: 'white', borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 16 },
  item: { display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, marginBottom: 12, borderBottom: '1px solid #f5f5f5' },
  bottomGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  infoText: { color: '#555', fontSize: 14, marginBottom: 4 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14, color: '#555' },
};
