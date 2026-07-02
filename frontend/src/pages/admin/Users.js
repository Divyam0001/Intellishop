import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllUsers, deleteUser } from '../../utils/api';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    getAllUsers().then(r => setUsers(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (id === currentUser._id) return toast.error("Can't delete your own account");
    if (!window.confirm('Delete this user?')) return;
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch (err) {
      toast.error('Error deleting user');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</div>
        <nav style={styles.nav}>
          {[['📊', 'Dashboard', '/admin'], ['📦', 'Products', '/admin/products'], ['🛒', 'Orders', '/admin/orders'], ['👥', 'Users', '/admin/users'], ['🏠', 'Back to Store', '/']].map(([icon, label, path]) => (
            <Link key={path} to={path} style={{ ...styles.navItem, ...(path === '/admin/users' ? styles.navActive : {}) }}>{icon} {label}</Link>
          ))}
        </nav>
      </div>

      <div style={styles.main}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Users ({users.length})</h1>

        {loading ? <p className="page-loader">Loading...</p> : (
          <div style={styles.tableCard}>
            <table style={styles.table}>
              <thead>
                <tr>{['Avatar', 'Name', 'Email', 'Role', 'Joined', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td style={styles.td}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: u.isAdmin ? '#e94560' : '#1a1a2e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                        {u.name?.[0]?.toUpperCase()}
                      </div>
                    </td>
                    <td style={{ ...styles.td, fontWeight: 600 }}>
                      {u.name}
                      {u._id === currentUser._id && <span style={{ marginLeft: 6, fontSize: 10, color: '#999' }}>(you)</span>}
                    </td>
                    <td style={{ ...styles.td, color: '#666' }}>{u.email}</td>
                    <td style={styles.td}>
                      <span className={`badge ${u.isAdmin ? 'badge-red' : 'badge-gray'}`}>{u.isAdmin ? '⭐ Admin' : 'Customer'}</span>
                    </td>
                    <td style={{ ...styles.td, fontSize: 12, color: '#999' }}>
                      {new Date(u.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td style={styles.td}>
                      <button style={styles.deleteBtn} onClick={() => handleDelete(u._id)} disabled={u._id === currentUser._id}>
                        Delete
                      </button>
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
  deleteBtn: { background: '#fff0f3', color: '#e94560', border: 'none', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 600, opacity: 1 },
};
