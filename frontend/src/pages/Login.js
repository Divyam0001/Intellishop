import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as loginAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginAPI(form);
      login(data);
      toast.success(`Welcome back, ${data.name}! 👋`);
      navigate(data.isAdmin ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Link to="/" style={styles.logo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</Link>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.sub}>Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary" style={styles.btn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>
        <p style={styles.footer}>Don't have an account? <Link to="/register" style={{ color: '#e94560', fontWeight: 600 }}>Sign Up</Link></p>
        <div style={styles.demo}>
          <p style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>Demo Admin Account:</p>
          <p style={{ fontSize: 12, color: '#666' }}>Create user with <code>isAdmin: true</code> in MongoDB</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf0 100%)', padding: 20 },
  card: { background: 'white', borderRadius: 16, padding: '40px', width: '100%', maxWidth: 420, boxShadow: '0 10px 40px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 32 },
  logo: { fontSize: 20, fontWeight: 700, letterSpacing: 2, fontFamily: "'Playfair Display', serif", display: 'block', marginBottom: 16 },
  title: { fontSize: 26, fontFamily: "'Playfair Display', serif", marginBottom: 6 },
  sub: { color: '#999', fontSize: 14 },
  field: { marginBottom: 18 },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  btn: { width: '100%', padding: '14px', fontSize: 15, justifyContent: 'center', marginTop: 8 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 13, color: '#666' },
  demo: { marginTop: 20, padding: 12, background: '#f8f8fc', borderRadius: 8, textAlign: 'center' },
};
