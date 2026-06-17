import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my').then(({ data }) => { setOrders(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <h1 style={{ marginBottom: 24 }}>My Orders</h1>
      {orders.length === 0 ? (
        <div className="empty">
          <p>No orders yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : orders.map(order => (
        <div key={order._id} className="order-card">
          <div className="order-header">
            <div>
              <p style={{ fontWeight: 700 }}>Order #{order._id.slice(-8).toUpperCase()}</p>
              <p style={{ color: '#888', fontSize: '0.85rem' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className={`status-badge status-${order.orderStatus}`}>{order.orderStatus}</span>
              <span className={`status-badge status-${order.paymentStatus}`}>{order.paymentStatus}</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>${order.totalPrice?.toFixed(2)}</span>
            <Link to={`/orders/${order._id}`} className="btn btn-outline btn-sm" style={{ color: '#333', borderColor: '#ddd' }}>View Details</Link>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {order.items?.slice(0, 3).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#f8f9fa', padding: '6px 10px', borderRadius: 6, fontSize: '0.85rem' }}>
                <img src={item.image} alt={item.name} style={{ width: 30, height: 30, objectFit: 'cover', borderRadius: 4 }} />
                {item.name} × {item.quantity}
              </div>
            ))}
            {order.items?.length > 3 && <span style={{ fontSize: '0.85rem', color: '#888', alignSelf: 'center' }}>+{order.items.length - 3} more</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
