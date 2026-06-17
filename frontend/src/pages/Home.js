import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { name: 'Electronics', icon: '📱' },
  { name: 'Clothing', icon: '👕' },
  { name: 'Footwear', icon: '👟' },
  { name: 'Home & Kitchen', icon: '🏠' },
  { name: 'Books', icon: '📚' },
  { name: 'Sports', icon: '⚽' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/products/featured').then(({ data }) => { setFeatured(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="container">
          <h1>Welcome to <span>ShopEZ</span></h1>
          <p>Discover thousands of products at unbeatable prices.</p>
          <div className="hero-btns">
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
            <Link to="/register" className="btn btn-outline">Join Free</Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="section" style={{ background: '#f8f9fa' }}>
        <h2 className="section-title">Shop by <span>Category</span></h2>
        <div className="categories-grid">
          {CATEGORIES.map(c => (
            <div key={c.name} className="category-card" onClick={() => navigate(`/products?category=${c.name}`)}>
              <div className="icon">{c.icon}</div>
              <p>{c.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="section">
        <h2 className="section-title">Featured <span>Products</span></h2>
        {loading ? <div className="loading">Loading products...</div> : (
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Link to="/products" className="btn btn-primary">View All Products</Link>
        </div>
      </div>

      {/* Banner */}
      <div style={{ background: 'linear-gradient(135deg, #e94560, #c73652)', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: 12 }}>Free Shipping on Orders Over $50</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: 24, opacity: 0.9 }}>Use code SHOPEZ at checkout for extra 10% off</p>
        <Link to="/products" className="btn" style={{ background: 'white', color: '#e94560' }}>Shop Now</Link>
      </div>
    </div>
  );
}
