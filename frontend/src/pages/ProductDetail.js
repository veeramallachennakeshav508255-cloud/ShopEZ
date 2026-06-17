import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/products/${id}`).then(({ data }) => setProduct(data)).catch(() => navigate('/products'));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login'); navigate('/login'); return; }
    try { await addToCart(product._id, qty); toast.success('Added to cart!'); } catch { toast.error('Failed'); }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login'); return; }
    try {
      await API.post(`/products/${id}/reviews`, { rating, comment });
      toast.success('Review submitted!');
      setComment(''); setRating(5);
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  if (!product) return <div className="loading">Loading...</div>;

  return (
    <div className="product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-img">
          <img src={product.image || 'https://via.placeholder.com/500x400'} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <p className="brand">{product.brand} • {product.category}</p>
          <h1>{product.name}</h1>
          <div className="rating" style={{ fontSize: '1.1rem' }}>
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span style={{ color: '#666' }}>({product.numReviews} reviews)</span>
          </div>
          <div className="price-row" style={{ margin: '16px 0' }}>
            <span className="big-price">${product.price}</span>
            {product.originalPrice && <span className="original-price" style={{ fontSize: '1.1rem' }}>${product.originalPrice}</span>}
            {product.discount > 0 && <span className="discount-badge" style={{ fontSize: '0.9rem' }}>{product.discount}% OFF</span>}
          </div>
          <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
          </span>
          <p style={{ color: '#555', lineHeight: 1.7, margin: '16px 0' }}>{product.description}</p>
          {product.stock > 0 && (
            <div className="qty-control">
              <span>Quantity:</span>
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
          )}
          <div className="action-btns">
            <button className="btn btn-primary" onClick={handleAddToCart} disabled={product.stock === 0}>Add to Cart 🛒</button>
            <button className="btn btn-outline" style={{ color: '#333', borderColor: '#ddd' }}
              onClick={() => { handleAddToCart(); navigate('/cart'); }}>Buy Now</button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="reviews-section">
        <h2 style={{ marginBottom: 20 }}>Customer Reviews ({product.numReviews})</h2>
        {product.reviews?.length === 0 && <p style={{ color: '#888' }}>No reviews yet. Be the first to review!</p>}
        {product.reviews?.map(r => (
          <div key={r._id} className="review-card">
            <div className="review-header">
              <span className="reviewer-name">{r.name}</span>
              <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="rating">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
            <p style={{ marginTop: 8 }}>{r.comment}</p>
          </div>
        ))}
        {user && (
          <form className="review-form" onSubmit={handleReview}>
            <h3>Write a Review</h3>
            <div className="form-group">
              <label>Rating</label>
              <select value={rating} onChange={e => setRating(Number(e.target.value))}>
                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Comment</label>
              <textarea rows={4} value={comment} onChange={e => setComment(e.target.value)} required placeholder="Share your experience..." />
            </div>
            <button type="submit" className="btn btn-primary">Submit Review</button>
          </form>
        )}
      </div>
    </div>
  );
}
