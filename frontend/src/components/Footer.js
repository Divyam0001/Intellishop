import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.grid}>
          <div>
            <h3 style={styles.brand}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</h3>
            <p style={styles.tagline}>Premium quality products delivered to your doorstep.</p>
          </div>
          <div>
            <h4 style={styles.heading}>Quick Links</h4>
            <div style={styles.linkList}>
              <Link to="/" style={styles.link}>Home</Link>
              <Link to="/products" style={styles.link}>Shop</Link>
              <Link to="/cart" style={styles.link}>Cart</Link>
              <Link to="/orders" style={styles.link}>Orders</Link>
            </div>
          </div>
          <div>
            <h4 style={styles.heading}>Account</h4>
            <div style={styles.linkList}>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
              <Link to="/profile" style={styles.link}>Profile</Link>
            </div>
          </div>
          <div>
            <h4 style={styles.heading}>Contact</h4>
            <p style={styles.link}>📧 support@intellishop.com</p>
            <p style={styles.link}>📞 +91 98765 43210</p>
            <p style={styles.link}>📍 Mumbai, India</p>
          </div>
        </div>
        <div style={styles.bottom}>
          <p>© 2025 IntelliShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: { background: '#1a1a2e', color: 'white', padding: '48px 0 0', marginTop: 'auto' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 },
  brand: { fontSize: 22, fontFamily: "'Playfair Display', serif", letterSpacing: 2, marginBottom: 8 },
  tagline: { color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7 },
  heading: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, color: 'rgba(255,255,255,0.9)' },
  linkList: { display: 'flex', flexDirection: 'column', gap: 8 },
  link: { color: 'rgba(255,255,255,0.6)', fontSize: 13, transition: 'color 0.2s' },
  bottom: { borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 32, padding: '20px 0', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 12 },
};
