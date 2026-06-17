import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const links = [
    { to: '/admin', label: '📊 Dashboard' },
    { to: '/admin/products', label: '📦 Products' },
    { to: '/admin/orders', label: '🧾 Orders' },
    { to: '/admin/users', label: '👥 Users' },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #2d2d4e' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#e94560' }}>ShopEZ</div>
          <div style={{ fontSize: '0.8rem', color: '#888', marginTop: 2 }}>Admin Panel</div>
        </div>

        {user && (
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #2d2d4e', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: '#e94560', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</div>
              <div style={{ color: '#888', fontSize: '0.75rem' }}>Administrator</div>
            </div>
          </div>
        )}

        <nav style={{ padding: '12px 0' }}>
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={pathname === link.to ? 'active' : ''}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', padding: '16px 0', borderTop: '1px solid #2d2d4e', position: 'absolute', bottom: 0, width: '100%' }}>
          <Link to="/" style={{ display: 'block', padding: '10px 20px', color: '#aaa', fontSize: '0.9rem' }}>🏠 View Store</Link>
          <button onClick={handleLogout} style={{ display: 'block', padding: '10px 20px', color: '#e94560', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', width: '100%', textAlign: 'left' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      <div className="admin-content" style={{ paddingBottom: 60 }}>
        {children}
      </div>
    </div>
  );
}
