import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../utils/api';

const STATUS_COLORS = { processing: 'badge-yellow', confirmed: 'badge-blue', shipped: 'badge-blue', delivered: 'badge-green', cancelled: 'badge-red' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(r => setOrders(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-loader">Loading orders...</p>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, marginBottom: 32 }}>My Orders</h1>
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, color: '#999' }}>
          <p style={{ fontSize: 48 }}>📦</p>
          <h3>No orders yet</h3>
          <Link to="/products" className="btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map(order => (
            <div key={order._id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <div>
                  <p style={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p style={styles.orderDate}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className={`badge ${STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
                  <Link to={`/orders/${order._id}`} className="btn-outline-red">View Details</Link>
                </div>
              </div>
              <div style={styles.orderItems}>
                {order.items.slice(0, 3).map((item, i) => (
                  <span key={i} style={styles.orderItem}>{item.name} × {item.quantity}</span>
                ))}
                {order.items.length > 3 && <span style={styles.orderItem}>+{order.items.length - 3} more</span>}
              </div>
              <div style={styles.orderFooter}>
                <span style={{ color: '#999', fontSize: 13 }}>{order.items.length} item(s) • {order.paymentMethod}</span>
                <span style={styles.orderTotal}>₹{order.totalPrice.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  orderCard: { background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderId: { fontWeight: 700, fontSize: 15 },
  orderDate: { color: '#999', fontSize: 12, marginTop: 2 },
  orderItems: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  orderItem: { background: '#f5f5f5', borderRadius: 6, padding: '4px 10px', fontSize: 12, color: '#555' },
  orderFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #f0f0f0' },
  orderTotal: { fontWeight: 700, fontSize: 16, color: '#1a1a2e' },
};
