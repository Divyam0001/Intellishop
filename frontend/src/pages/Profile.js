// Profile.js
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../utils/api';
import { toast } from 'react-toastify';

export function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await updateProfile(form);
      login({ ...user, ...data });
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating profile');
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: 600 }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, marginBottom: 32 }}>My Profile</h1>
      <div style={{ background: 'white', borderRadius: 12, padding: 32, boxShadow: '0 2px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, padding: '20px', background: '#f8f8fc', borderRadius: 10 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#e94560', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700 }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif" }}>{user?.name}</h3>
            <p style={{ color: '#999', fontSize: 13 }}>{user?.email}</p>
            {user?.isAdmin && <span className="badge badge-red" style={{ marginTop: 4 }}>Admin</span>}
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          {[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['password', 'New Password (optional)', 'password']].map(([key, label, type]) => (
            <div key={key} style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</label>
              <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={type === 'password' ? '••••••••' : undefined} required={key !== 'password'} />
            </div>
          ))}
          <button type="submit" className="btn-primary" style={{ padding: '12px 28px' }} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
