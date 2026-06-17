import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to add to cart'); return; }
    try {
      await addToCart(product._id, 1);
      toast.success('Added to cart!');
    } catch { toast.error('Failed to add to cart'); }
  };

  return (
    <Link to={`/products/${product._id}`}>
      <div className="product-card">
        <img src={product.image || 'https://via.placeholder.com/300x200'} alt={product.name} />
        <div className="product-card-body">
          <p className="brand">{product.brand}</p>
          <h3>{product.name}</h3>
          <div className="rating">
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span>({product.numReviews})</span>
          </div>
          <div className="price-row">
            <span className="price">${product.price}</span>
            {product.originalPrice && <span className="original-price">${product.originalPrice}</span>}
            {product.discount > 0 && <span className="discount-badge">{product.discount}% off</span>}
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAddToCart}
            disabled={product.stock === 0}>
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
}
