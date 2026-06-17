import React, { useEffect, useState } from 'react';
import API from '../../api';
import AdminLayout from './AdminLayout';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const load = () => API.get('/orders/admin/all').then(({ data }) => setOrders(data));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, orderStatus) => {
    try { await API.put(`/orders/${id}/status`, { orderStatus }); toast.success('Status updated!'); load(); }
    catch { toast.error('Failed to update'); }
  };

  return (
    <AdminLayout>
      <h1>All Orders ({orders.length})</h1>
      <div className="admin-table" style={{ marginTop: 24 }}>
        <table>
          <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th><th>Update</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td>#{o._id.slice(-8).toUpperCase()}</td>
                <td>{o.user?.name}<br /><span style={{ fontSize: '0.8rem', color: '#888' }}>{o.user?.email}</span></td>
                <td>{o.items?.length} item(s)</td>
                <td>${o.totalPrice?.toFixed(2)}</td>
                <td><span className={`status-badge status-${o.paymentStatus}`}>{o.paymentStatus}</span></td>
                <td><span className={`status-badge status-${o.orderStatus}`}>{o.orderStatus}</span></td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                <td>
                  <select value={o.orderStatus} onChange={e => updateStatus(o._id, e.target.value)}
                    style={{ padding: '4px 8px', borderRadius: 4, border: '1px solid #ddd', fontSize: '0.85rem' }}>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
