import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?keyword=${search}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">Shop<span>EZ</span></Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
          <button type="submit">🔍</button>
        </form>

        <div className="navbar-links">
          <Link to="/products">Products</Link>

          {user ? (
            <>
              {user.role !== 'admin' && (
                <Link to="/cart" className="cart-icon">
                  🛒
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
              )}
              <div className="dropdown">
                <span style={{ cursor: 'pointer', color: '#ccc' }}>
                  {user.role === 'admin' ? '🛡️' : '👤'} {user.name.split(' ')[0]}
                </span>
                <div className="dropdown-menu">
                  {user.role === 'admin' ? (
                    <>
                      <Link to="/admin">📊 Dashboard</Link>
                      <Link to="/admin/products">📦 Products</Link>
                      <Link to="/admin/orders">🧾 Orders</Link>
                      <Link to="/admin/users">👥 Users</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/profile">👤 Profile</Link>
                      <Link to="/orders">🧾 My Orders</Link>
                    </>
                  )}
                  <a onClick={handleLogout} style={{ cursor: 'pointer', color: '#e94560' }}>🚪 Logout</a>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/admin/login" style={{ color: '#e94560', fontWeight: 600 }}>Admin</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
