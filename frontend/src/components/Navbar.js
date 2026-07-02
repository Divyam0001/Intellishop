import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>

        {/* Logo — unchanged */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoAccent}>INTELLI</span>SHOP
        </Link>

        {/* Nav links */}
        <div style={styles.links}>
          {/* ── NEW: Home ── */}
          <Link to="/" style={styles.link}>🏠 Home</Link>

          {/* Shop — already existed */}
          <Link to="/products" style={styles.link}>Shop</Link>

          {/* ── NEW: Orders (logged-in only) ── */}
          {user && (
            <Link to="/orders" style={styles.link}>📦 Orders</Link>
          )}

          {isAdmin && <Link to="/admin" style={styles.link}>Dashboard</Link>}
        </div>

        <div style={styles.actions}>
          {/* ── UPDATED: Cart with icon + "Cart" text ── */}
          <Link to="/cart" style={styles.cartBtn}>
            🛒 <span style={{ fontSize: 13, fontWeight: 600 }}>Cart</span>
            {totalItems > 0 && <span style={styles.cartBadge}>{totalItems}</span>}
          </Link>

          {/* User dropdown — completely unchanged */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button style={styles.userBtn} onClick={() => setDropdownOpen(!dropdownOpen)}>
                <span style={styles.avatar}>{user.name?.[0]?.toUpperCase()}</span>
                {user.name?.split(' ')[0]}
                <span>▾</span>
              </button>
              {dropdownOpen && (
                <div style={styles.dropdown}>
                  <Link to="/profile" style={styles.dropItem} onClick={() => setDropdownOpen(false)}>👤 Profile</Link>
                  <Link to="/orders" style={styles.dropItem} onClick={() => setDropdownOpen(false)}>📦 My Orders</Link>
                  {isAdmin && <Link to="/admin" style={styles.dropItem} onClick={() => setDropdownOpen(false)}>⚙️ Admin</Link>}
                  <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '4px 0' }} />
                  <button style={{ ...styles.dropItem, width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: '#e94560' }} onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/login" className="btn-secondary" style={{ padding: '8px 18px', fontSize: 13 }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  // ── All original styles preserved exactly ──
  nav: {
    background: '#1a1a2e',
    position: 'sticky', top: 0, zIndex: 1000,
    boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
  },
  inner: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 20px', height: 64, gap: 16,
  },
  logo: {
    color: 'white', fontSize: 22, fontWeight: 700, letterSpacing: 2,
    fontFamily: "'Playfair Display', serif", textDecoration: 'none', flexShrink: 0,
  },
  logoAccent: { color: '#e94560' },
  links: { display: 'flex', gap: 20, alignItems: 'center' },
  link: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: 500, textDecoration: 'none' },
  actions: { display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 },
  cartBtn: {
    position: 'relative', color: 'white', fontSize: 18,
    background: 'rgba(255,255,255,0.1)', border: 'none', padding: '8px 14px',
    borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
    textDecoration: 'none',
  },
  cartBadge: {
    position: 'absolute', top: -4, right: -4,
    background: '#e94560', color: 'white', borderRadius: '50%',
    width: 18, height: 18, fontSize: 10, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  userBtn: {
    display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)',
    color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer',
    fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
  },
  avatar: {
    background: '#e94560', color: 'white', borderRadius: '50%',
    width: 24, height: 24, display: 'inline-flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 12, fontWeight: 700,
  },
  dropdown: {
    position: 'absolute', top: '100%', right: 0, marginTop: 8,
    background: 'white', borderRadius: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    minWidth: 180, overflow: 'hidden', zIndex: 100,
  },
  dropItem: {
    display: 'block', padding: '10px 16px', fontSize: 13, color: '#333',
    transition: 'background 0.15s', textDecoration: 'none',
  },


};
