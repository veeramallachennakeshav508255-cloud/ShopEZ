import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>ShopEZ</h3>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>Your one-stop destination for effortless online shopping.</p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
        </div>
        <div className="footer-col">
          <h3>Categories</h3>
          <Link to="/products?category=Electronics">Electronics</Link>
          <Link to="/products?category=Clothing">Clothing</Link>
          <Link to="/products?category=Footwear">Footwear</Link>
          <Link to="/products?category=Books">Books</Link>
        </div>
        <div className="footer-col">
          <h3>Contact</h3>
          <p style={{ fontSize: '0.9rem' }}>📧 support@shopez.com</p>
          <p style={{ fontSize: '0.9rem' }}>📞 +1 800 SHOPEZ</p>
          <p style={{ fontSize: '0.9rem' }}>📍 123 Commerce St</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 ShopEZ. All rights reserved.</p>
      </div>
    </footer>
  );
}
