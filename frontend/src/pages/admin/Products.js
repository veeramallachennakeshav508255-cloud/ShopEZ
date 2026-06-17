import React, { useEffect, useState, useCallback } from 'react';
import API from '../../api';
import AdminLayout from './AdminLayout';
import toast from 'react-hot-toast';

const EMPTY_FORM = {
  name: '', description: '', price: '', originalPrice: '',
  category: '', brand: '', image: '', stock: '',
  discount: 0, featured: false
};

const CATEGORIES = ['Electronics', 'Clothing', 'Footwear', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys'];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const load = useCallback(() => {
    const params = { page, limit: 10 };
    if (search) params.keyword = search;
    API.get('/products', { params }).then(({ data }) => {
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    }).catch(() => toast.error('Failed to load products'));
  }, [page, search]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setModal(true);
  };

  const openEdit = (p) => {
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price || '',
      originalPrice: p.originalPrice || '',
      category: p.category || '',
      brand: p.brand || '',
      image: p.image || '',
      stock: p.stock || '',
      discount: p.discount || 0,
      featured: p.featured || false
    });
    setEditId(p._id);
    setModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        stock: Number(form.stock),
        discount: Number(form.discount)
      };
      if (editId) {
        await API.put(`/products/${editId}`, payload);
        toast.success('✅ Product updated successfully!');
      } else {
        await API.post('/products', payload);
        toast.success('✅ Product added successfully!');
      }
      setModal(false);
      setEditId(null);
      setForm(EMPTY_FORM);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
    setSaving(false);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await API.delete(`/products/${id}`);
      toast.success('Product deleted');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  const closeModal = () => {
    setModal(false);
    setEditId(null);
    setForm(EMPTY_FORM);
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ margin: 0 }}>Products <span style={{ color: '#888', fontSize: '1rem', fontWeight: 400 }}>({total} total)</span></h1>
        <button className="btn btn-primary" onClick={openAdd} style={{ fontSize: '1rem' }}>+ Add New Product</button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8, width: 300, fontSize: '0.95rem' }}
        />
      </div>

      {/* Table */}
      <div className="admin-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Discount</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr><td colSpan={9} style={{ textAlign: 'center', color: '#888', padding: 32 }}>No products found</td></tr>
            )}
            {products.map(p => (
              <tr key={p._id}>
                <td>
                  <img
                    src={p.image || 'https://via.placeholder.com/45'}
                    alt={p.name}
                    style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8, border: '1px solid #eee' }}
                    onError={e => { e.target.src = 'https://via.placeholder.com/45'; }}
                  />
                </td>
                <td><strong>{p.name}</strong></td>
                <td><span style={{ background: '#f0f0f0', padding: '3px 8px', borderRadius: 4, fontSize: '0.8rem' }}>{p.category}</span></td>
                <td>{p.brand}</td>
                <td>
                  <span style={{ color: '#e94560', fontWeight: 700 }}>${p.price}</span>
                  {p.originalPrice && <span style={{ color: '#aaa', textDecoration: 'line-through', fontSize: '0.8rem', marginLeft: 4 }}>${p.originalPrice}</span>}
                </td>
                <td>
                  <span className={`status-badge ${p.stock > 10 ? 'status-delivered' : p.stock > 0 ? 'status-processing' : 'status-cancelled'}`}>
                    {p.stock}
                  </span>
                </td>
                <td>{p.discount > 0 ? <span style={{ color: '#e94560', fontWeight: 600 }}>{p.discount}%</span> : '—'}</td>
                <td style={{ textAlign: 'center' }}>{p.featured ? '✅' : '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => openEdit(p)}
                      style={{ background: '#16213e', color: 'white' }}
                    >✏️ Edit</button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(p._id, p.name)}
                    >🗑️ Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="pagination" style={{ marginTop: 16 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
            <button key={p} className={page === p ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next →</button>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 600, width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ margin: 0 }}>{editId ? '✏️ Edit Product' : '➕ Add New Product'}</h2>
              <button onClick={closeModal} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#888' }}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="form-group">
                <label>Product Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. iPhone 15 Pro" />
              </div>

              {/* Brand + Category */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Brand *</label>
                  <input name="brand" value={form.brand} onChange={handleChange} required placeholder="e.g. Apple" />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} required>
                    <option value="">Select Category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label>Description *</label>
                <textarea name="description" rows={3} value={form.description} onChange={handleChange} required placeholder="Product description..." />
              </div>

              {/* Image URL */}
              <div className="form-group">
                <label>Image URL</label>
                <input name="image" value={form.image} onChange={handleChange} placeholder="https://images.unsplash.com/..." />
                {form.image && (
                  <img src={form.image} alt="preview" onError={e => e.target.style.display='none'}
                    style={{ marginTop: 8, width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #eee' }} />
                )}
              </div>

              {/* Price + Original Price */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required placeholder="0.00" />
                </div>
                <div className="form-group">
                  <label>Original Price ($)</label>
                  <input name="originalPrice" type="number" min="0" step="0.01" value={form.originalPrice} onChange={handleChange} placeholder="0.00" />
                </div>
              </div>

              {/* Stock + Discount */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Stock Quantity *</label>
                  <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required placeholder="0" />
                </div>
                <div className="form-group">
                  <label>Discount (%)</label>
                  <input name="discount" type="number" min="0" max="100" value={form.discount} onChange={handleChange} placeholder="0" />
                </div>
              </div>

              {/* Featured */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, padding: '12px 16px', background: '#f8f9fa', borderRadius: 8 }}>
                <input type="checkbox" id="featured" name="featured" checked={form.featured} onChange={handleChange} style={{ width: 18, height: 18, cursor: 'pointer' }} />
                <label htmlFor="featured" style={{ cursor: 'pointer', fontWeight: 600, margin: 0 }}>
                  ⭐ Mark as Featured Product (shown on homepage)
                </label>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" disabled={saving}
                  style={{ flex: 1, padding: '14px', background: saving ? '#ccc' : '#e94560', color: 'white', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
                  {saving ? 'Saving...' : editId ? '💾 Save Changes' : '➕ Add Product'}
                </button>
                <button type="button" onClick={closeModal}
                  style={{ padding: '14px 24px', background: '#f0f0f0', border: 'none', borderRadius: 8, fontSize: '1rem', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
