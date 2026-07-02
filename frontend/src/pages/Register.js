import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register as registerAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      const { data } = await registerAPI({ name: form.name, email: form.email, password: form.password });
      login(data);
      toast.success(`Welcome to IntelliShop, ${data.name}! 🎉`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Link to="/" style={styles.logo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</Link>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.sub}>Join thousands of shoppers</p>
        </div>
        <form onSubmit={handleSubmit}>
          {[['name', 'Full Name', 'text', 'John Doe'], ['email', 'Email Address', 'email', 'you@example.com'], ['password', 'Password', 'password', '••••••••'], ['confirm', 'Confirm Password', 'password', '••••••••']].map(([key, label, type, placeholder]) => (
            <div key={key} style={styles.field}>
              <label style={styles.label}>{label}</label>
              <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} required />
            </div>
          ))}
          <button type="submit" className="btn-primary" style={styles.btn} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account →'}
          </button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to="/login" style={{ color: '#e94560', fontWeight: 600 }}>Sign In</Link></p>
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
  field: { marginBottom: 16 },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  btn: { width: '100%', padding: '14px', fontSize: 15, justifyContent: 'center', marginTop: 8 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 13, color: '#666' },
};
