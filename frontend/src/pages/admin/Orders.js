import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrders, updateOrderStatus } from '../../utils/api';
import { toast } from 'react-toastify';

const STATUSES = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];
const STATUS_COLORS = { processing: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#e94560' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllOrders().then(r => setOrders(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o._id === id ? { ...o, orderStatus: status } : o));
      toast.success('Order status updated!');
    } catch (err) {
      toast.error('Error updating status');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</div>
        <nav style={styles.nav}>
          {[['📊', 'Dashboard', '/admin'], ['📦', 'Products', '/admin/products'], ['🛒', 'Orders', '/admin/orders'], ['👥', 'Users', '/admin/users'], ['🏠', 'Back to Store', '/']].map(([icon, label, path]) => (
            <Link key={path} to={path} style={{ ...styles.navItem, ...(path === '/admin/orders' ? styles.navActive : {}) }}>{icon} {label}</Link>
          ))}
        </nav>
      </div>

      <div style={styles.main}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Orders ({orders.length})</h1>

        {loading ? <p className="page-loader">Loading...</p> : (
          <div style={styles.tableCard}>
            <table style={styles.table}>
              <thead>
                <tr>{['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Update Status'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td style={styles.td}>
                      <Link to={`/orders/${order._id}`} style={{ color: '#3b82f6', fontWeight: 600 }}>
                        #{order._id.slice(-6).toUpperCase()}
                      </Link>
                    </td>
                    <td style={styles.td}>
                      <p style={{ fontWeight: 600, fontSize: 13 }}>{order.user?.name || 'N/A'}</p>
                      <p style={{ color: '#999', fontSize: 11 }}>{order.user?.email}</p>
                    </td>
                    <td style={styles.td}>{order.items?.length} items</td>
                    <td style={{ ...styles.td, fontWeight: 700 }}>₹{order.totalPrice?.toLocaleString()}</td>
                    <td style={styles.td}>{order.paymentMethod}</td>
                    <td style={styles.td}>
                      <span style={{ ...styles.badge, background: STATUS_COLORS[order.orderStatus] + '22', color: STATUS_COLORS[order.orderStatus] }}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td style={{ ...styles.td, fontSize: 11, color: '#999' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td style={styles.td}>
                      <select
                        value={order.orderStatus}
                        onChange={e => handleStatus(order._id, e.target.value)}
                        style={{ fontSize: 12, padding: '4px 8px', border: '1.5px solid #ddd', borderRadius: 6, cursor: 'pointer' }}
                      >
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', background: '#f5f7fb' },
  sidebar: { width: 240, background: '#1a1a2e', flexShrink: 0, padding: '24px 0' },
  sidebarLogo: { color: 'white', fontSize: 18, fontWeight: 700, letterSpacing: 2, fontFamily: "'Playfair Display', serif", padding: '0 24px 32px' },
  nav: { display: 'flex', flexDirection: 'column' },
  navItem: { color: 'rgba(255,255,255,0.7)', padding: '12px 24px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 10 },
  navActive: { background: 'rgba(233,69,96,0.2)', color: '#e94560', borderRight: '3px solid #e94560' },
  main: { flex: 1, padding: 32, overflow: 'auto' },
  tableCard: { background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.5, padding: '14px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' },
  td: { padding: '12px 16px', fontSize: 13, color: '#333', borderBottom: '1px solid #f8f8f8' },
  badge: { padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, textTransform: 'capitalize' },
};
