import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const shipping = cartTotal > 50 ? 0 : 9.99;
  const total = cartTotal + shipping;
  const [form, setForm] = useState({ street: '', city: '', state: '', zip: '', country: 'US', paymentMethod: 'COD' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const items = cart.items.map(i => ({ product: i.product._id, name: i.product.name, image: i.product.image, price: i.product.price, quantity: i.quantity }));
      const { data } = await API.post('/orders', { shippingAddress: { street: form.street, city: form.city, state: form.state, zip: form.zip, country: form.country }, paymentMethod: form.paymentMethod, items, itemsPrice: cartTotal, shippingPrice: shipping, totalPrice: total });
      await clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data._id}`);
    } catch (err) { toast.error(err.response?.data?.message || 'Order failed'); setLoading(false); }
  };

  return (
    <div className="checkout-page">
      <h1 style={{ marginBottom: 24 }}>Checkout</h1>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Address</h2>
          <div className="form-group">
            <label>Street Address</label>
            <input name="street" value={form.street} onChange={handleChange} required placeholder="123 Main St" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} required placeholder="New York" />
            </div>
            <div className="form-group">
              <label>State</label>
              <input name="state" value={form.state} onChange={handleChange} required placeholder="NY" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>ZIP Code</label>
              <input name="zip" value={form.zip} onChange={handleChange} required placeholder="10001" />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input name="country" value={form.country} onChange={handleChange} required placeholder="US" />
            </div>
          </div>
          <h2 style={{ marginTop: 24 }}>Payment Method</h2>
          <div className="form-group">
            <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
              <option value="COD">Cash on Delivery</option>
              <option value="Card">Credit/Debit Card</option>
              <option value="UPI">UPI</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          {cart.items?.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.9rem' }}>
              <span>{item.product?.name} × {item.quantity}</span>
              <span>${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-row" style={{ marginTop: 12 }}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
          <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
}
