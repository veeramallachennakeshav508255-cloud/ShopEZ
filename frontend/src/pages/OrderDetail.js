import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => { API.get(`/orders/${id}`).then(({ data }) => setOrder(data)); }, [id]);

  if (!order) return <div className="loading">Loading...</div>;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px' }}>
      <Link to="/orders" style={{ color: '#e94560', marginBottom: 20, display: 'inline-block' }}>← Back to Orders</Link>
      <h1 style={{ marginBottom: 8 }}>Order #{order._id.slice(-8).toUpperCase()}</h1>
      <p style={{ color: '#888', marginBottom: 24 }}>Placed on {new Date(order.createdAt).toLocaleDateString()}</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <div className="profile-card">
          <h3 style={{ marginBottom: 12 }}>Shipping Address</h3>
          <p>{order.shippingAddress?.street}</p>
          <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}</p>
          <p>{order.shippingAddress?.country}</p>
        </div>
        <div className="profile-card">
          <h3 style={{ marginBottom: 12 }}>Order Status</h3>
          <p><span className={`status-badge status-${order.orderStatus}`}>{order.orderStatus}</span></p>
          <p style={{ marginTop: 8 }}>Payment: <span className={`status-badge status-${order.paymentStatus}`}>{order.paymentStatus}</span></p>
          <p style={{ marginTop: 8 }}>Method: {order.paymentMethod}</p>
        </div>
      </div>

      <div className="cart-items" style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 10px rgba(0,0,0,0.08)', marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16 }}>Items Ordered</h3>
        {order.items?.map((item, i) => (
          <div key={i} className="cart-item">
            <img src={item.image} alt={item.name} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }} />
            <div className="cart-item-info"><h4>{item.name}</h4><p>${item.price}</p></div>
            <span>Qty: {item.quantity}</span>
            <span style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="cart-summary" style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }}>
        <div className="summary-row"><span>Items</span><span>${order.itemsPrice?.toFixed(2)}</span></div>
        <div className="summary-row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice}`}</span></div>
        <div className="summary-row total"><span>Total</span><span>${order.totalPrice?.toFixed(2)}</span></div>
      </div>
    </div>
  );
}
