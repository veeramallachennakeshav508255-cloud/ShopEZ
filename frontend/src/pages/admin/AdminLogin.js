import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role !== 'admin') {
        toast.error('Access denied. Admin only.');
        setLoading(false);
        return;
      }
      toast.success(`Welcome, ${user.name}!`);
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: 'white', borderRadius: 16, padding: 48, width: '100%', maxWidth: 420, boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '3rem', marginBottom: 8 }}>🛡️</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1a1a2e' }}>Admin Portal</h2>
          <p style={{ color: '#888', marginTop: 4 }}>ShopEZ Administration Panel</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#333' }}>Admin Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              placeholder="admin@shopez.com"
              style={{ marginTop: 6 }}
            />
          </div>
          <div className="form-group">
            <label style={{ fontWeight: 600, color: '#333' }}>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
              placeholder="••••••••"
              style={{ marginTop: 6 }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ width: '100%', padding: '14px', background: loading ? '#ccc' : '#e94560', color: 'white', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', marginTop: 8 }}
          >
            {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div style={{ background: '#f8f9fa', borderRadius: 8, padding: 14, marginTop: 20, fontSize: '0.85rem', textAlign: 'center' }}>
          <p style={{ fontWeight: 600, marginBottom: 4 }}>Demo Admin Credentials</p>
          <p style={{ color: '#555' }}>admin@shopez.com / admin123</p>
        </div>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <a href="/" style={{ color: '#888', fontSize: '0.9rem' }}>← Back to Store</a>
        </div>
      </div>
    </div>
  );
}
