import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  useEffect(() => {
    API.get('/products/categories').then(({ data }) => setCategories(data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 12 };
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    if (sort) params.sort = sort;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    API.get('/products', { params }).then(({ data }) => {
      setProducts(data.products); setTotal(data.total); setPages(data.pages); setLoading(false);
    }).catch(() => setLoading(false));
  }, [keyword, category, sort, page, minPrice, maxPrice]);

  const updateParam = (key, value) => {
    const p = Object.fromEntries(searchParams);
    if (value) p[key] = value; else delete p[key];
    if (key !== 'page') delete p.page;
    setSearchParams(p);
  };

  return (
    <div className="products-page">
      <aside className="filters">
        <div className="filter-card">
          <h3>Filters</h3>
          <div className="filter-group">
            <label>Category</label>
            <select value={category} onChange={e => updateParam('category', e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Price Range</label>
            <div className="price-range">
              <input type="number" placeholder="Min" value={minPrice} onChange={e => updateParam('minPrice', e.target.value)} />
              <input type="number" placeholder="Max" value={maxPrice} onChange={e => updateParam('maxPrice', e.target.value)} />
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}
            onClick={() => setSearchParams({})}>Clear Filters</button>
        </div>
      </aside>

      <div className="products-main">
        <div className="products-header">
          <p>{total} products found {keyword && `for "${keyword}"`}</p>
          <select className="sort-select" value={sort} onChange={e => updateParam('sort', e.target.value)}>
            <option value="">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading ? <div className="loading">Loading...</div> : products.length === 0 ? (
          <div className="empty"><p>No products found.</p></div>
        ) : (
          <>
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
            {pages > 1 && (
              <div className="pagination">
                {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                  <button key={p} className={page === p ? 'active' : ''} onClick={() => updateParam('page', p)}>{p}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
