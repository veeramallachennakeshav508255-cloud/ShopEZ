import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api';
import AdminLayout from './AdminLayout';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [productCount, setProductCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    API.get('/orders/admin/stats').then(({ data }) => setStats(data));
    API.get('/products?limit=1').then(({ data }) => setProductCount(data.total));
    API.get('/users').then(({ data }) => setUserCount(data.length));
  }, []);

  return (
    <AdminLayout>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-icon">🧾</div><div className="stat-label">Total Orders</div><div className="stat-value">{stats?.totalOrders || 0}</div></div>
        <div className="stat-card"><div className="stat-icon">💰</div><div className="stat-label">Total Revenue</div><div className="stat-value">${stats?.totalRevenue?.toFixed(2) || '0.00'}</div></div>
        <div className="stat-card"><div className="stat-icon">📦</div><div className="stat-label">Total Products</div><div className="stat-value">{productCount}</div></div>
        <div className="stat-card"><div className="stat-icon">👥</div><div className="stat-label">Total Users</div><div className="stat-value">{userCount}</div></div>
      </div>

      <h2 style={{ marginBottom: 16 }}>Order Status Breakdown</h2>
      <div className="stats-grid" style={{ marginBottom: 32 }}>
        {stats?.ordersByStatus?.map(s => (
          <div key={s._id} className="stat-card">
            <div className="stat-label">{s._id}</div>
            <div className="stat-value">{s.count}</div>
          </div>
        ))}
      </div>

      <h2 style={{ marginBottom: 16 }}>Recent Orders</h2>
      <div className="admin-table">
        <table>
          <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            {stats?.recentOrders?.map(o => (
              <tr key={o._id}>
                <td>#{o._id.slice(-8).toUpperCase()}</td>
                <td>{o.user?.name}</td>
                <td>${o.totalPrice?.toFixed(2)}</td>
                <td><span className={`status-badge status-${o.orderStatus}`}>{o.orderStatus}</span></td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                <td><Link to={`/orders/${o._id}`} className="btn btn-secondary btn-sm">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
