import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, cartTotal, updateItem, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const items = cart.items || [];
  const shipping = cartTotal > 50 ? 0 : 9.99;

  if (items.length === 0) return (
    <div className="cart-page">
      <div className="empty">
        <p style={{ fontSize: '3rem' }}>🛒</p>
        <p>Your cart is empty</p>
        <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <h1 style={{ marginBottom: 24 }}>Shopping Cart ({items.length} items)</h1>
      <div className="cart-grid">
        <div className="cart-items">
          {items.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.product?.image || 'https://via.placeholder.com/80'} alt={item.product?.name} />
              <div className="cart-item-info">
                <h4>{item.product?.name}</h4>
                <p>${item.product?.price}</p>
              </div>
              <div className="qty-control">
                <button onClick={() => updateItem(item._id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item._id, item.quantity + 1)}>+</button>
              </div>
              <span style={{ fontWeight: 700, minWidth: 70, textAlign: 'right' }}>
                ${((item.product?.price || 0) * item.quantity).toFixed(2)}
              </span>
              <button className="btn btn-danger btn-sm" onClick={() => { removeItem(item._id); toast.success('Removed'); }}>✕</button>
            </div>
          ))}
          <div style={{ marginTop: 16, textAlign: 'right' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => { clearCart(); toast.success('Cart cleared'); }}>Clear Cart</button>
          </div>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
          {shipping > 0 && <p style={{ fontSize: '0.8rem', color: '#888' }}>Add ${(50 - cartTotal).toFixed(2)} more for free shipping</p>}
          <div className="summary-row total"><span>Total</span><span>${(cartTotal + shipping).toFixed(2)}</span></div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: 12, color: '#888', fontSize: '0.9rem' }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
