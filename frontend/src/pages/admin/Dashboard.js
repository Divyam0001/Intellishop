import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminStats } from '../../utils/api';

const STATUS_COLORS = { processing: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#e94560' };

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-loader">Loading dashboard...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</div>
        <nav style={styles.nav}>
          {[['📊', 'Dashboard', '/admin'], ['📦', 'Products', '/admin/products'], ['🛒', 'Orders', '/admin/orders'], ['👥', 'Users', '/admin/users'], ['🏠', 'Back to Store', '/']].map(([icon, label, path]) => (
            <Link key={path} to={path} style={styles.navItem}>{icon} {label}</Link>
          ))}
        </nav>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.title}>Dashboard Overview</h1>
          <p style={styles.date}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>

        {/* Stats Cards */}
        <div style={styles.statsGrid}>
          {[
            { icon: '💰', label: 'Total Revenue', value: `₹${stats?.totalRevenue?.toLocaleString() || 0}`, color: '#22c55e', bg: '#f0fff4' },
            { icon: '🛒', label: 'Total Orders', value: stats?.totalOrders || 0, color: '#3b82f6', bg: '#eff6ff' },
            { icon: '📦', label: 'Products', value: stats?.totalProducts || 0, color: '#8b5cf6', bg: '#f5f3ff' },
            { icon: '👥', label: 'Users', value: stats?.totalUsers || 0, color: '#f59e0b', bg: '#fffbeb' },
          ].map(s => (
            <div key={s.label} style={{ ...styles.statCard, background: s.bg }}>
              <div style={styles.statIcon}>{s.icon}</div>
              <div>
                <p style={styles.statLabel}>{s.label}</p>
                <p style={{ ...styles.statValue, color: s.color }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.bottomGrid}>
          {/* Recent Orders */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>Recent Orders</h3>
              <Link to="/admin/orders" style={{ color: '#e94560', fontSize: 13 }}>View all →</Link>
            </div>
            {stats?.recentOrders?.length > 0 ? (
              <table style={styles.table}>
                <thead>
                  <tr>{['Order ID', 'Customer', 'Total', 'Status'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map(order => (
                    <tr key={order._id}>
                      <td style={styles.td}>#{order._id.slice(-6).toUpperCase()}</td>
                      <td style={styles.td}>{order.user?.name || 'N/A'}</td>
                      <td style={styles.td}>₹{order.totalPrice?.toLocaleString()}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.badge, background: STATUS_COLORS[order.orderStatus] + '22', color: STATUS_COLORS[order.orderStatus] }}>
                          {order.orderStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p style={{ color: '#999', padding: '20px 0', textAlign: 'center' }}>No orders yet</p>}
          </div>

          {/* Top Products */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>Top Products</h3>
              <Link to="/admin/products" style={{ color: '#e94560', fontSize: 13 }}>View all →</Link>
            </div>
            {stats?.topProducts?.length > 0 ? (
              stats.topProducts.map((p, i) => (
                <div key={p._id} style={styles.topItem}>
                  <span style={styles.topRank}>{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</p>
                    <p style={{ color: '#999', fontSize: 12 }}>{p.sold || 0} sold</p>
                  </div>
                  <span style={{ fontWeight: 700, color: '#1a1a2e' }}>₹{p.price.toLocaleString()}</span>
                </div>
              ))
            ) : <p style={{ color: '#999', padding: '20px 0', textAlign: 'center' }}>No products yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', background: '#f5f7fb' },
  sidebar: { width: 240, background: '#1a1a2e', flexShrink: 0, padding: '24px 0' },
  sidebarLogo: { color: 'white', fontSize: 18, fontWeight: 700, letterSpacing: 2, fontFamily: "'Playfair Display', serif", padding: '0 24px 32px' },
  nav: { display: 'flex', flexDirection: 'column' },
  navItem: { color: 'rgba(255,255,255,0.7)', padding: '12px 24px', fontSize: 14, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 10 },
  main: { flex: 1, padding: 32, overflow: 'auto' },
  header: { marginBottom: 32 },
  title: { fontSize: 26, fontFamily: "'Playfair Display', serif", marginBottom: 4 },
  date: { color: '#999', fontSize: 13 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 32 },
  statCard: { borderRadius: 12, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 },
  statIcon: { fontSize: 36 },
  statLabel: { fontSize: 12, color: '#666', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValue: { fontSize: 24, fontWeight: 700, marginTop: 2 },
  bottomGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 },
  card: { background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  cardTitle: { fontFamily: "'Playfair Display', serif", fontSize: 17 },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.5, paddingBottom: 10, borderBottom: '1px solid #f0f0f0' },
  td: { padding: '10px 0', fontSize: 13, color: '#333', borderBottom: '1px solid #f8f8f8' },
  badge: { padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, textTransform: 'capitalize' },
  topItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #f5f5f5' },
  topRank: { width: 28, height: 28, borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 },
};
