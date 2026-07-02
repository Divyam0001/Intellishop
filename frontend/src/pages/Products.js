import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../utils/api';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    getCategories().then(r => setCategories(r.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    getProducts({ keyword, category, sort, page, limit: 12 })
      .then(r => { setProducts(r.data.products); setTotal(r.data.total); setPages(r.data.pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [keyword, category, sort, page]);

  // For filters/search/sort — resets to page 1
  const setParam = (key, value) => {
    const params = Object.fromEntries(searchParams);
    if (value) params[key] = value; else delete params[key];
    params.page = 1;
    setSearchParams(params);
  };

  // For pagination only — keeps all existing params, just changes page
  const goToPage = (pageNum) => {
    const params = Object.fromEntries(searchParams);
    params.page = pageNum;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>All Products</h1>
          <p style={styles.count}>{total} products found</p>
        </div>
        <input
          type="text"
          placeholder="🔍 Search products..."
          defaultValue={keyword}
          style={{ maxWidth: 280 }}
          onChange={e => setParam('keyword', e.target.value)}
        />
      </div>

      <div style={styles.layout}>
        {/* Sidebar Filters */}
        <aside style={styles.sidebar}>
          <div style={styles.filterGroup}>
            <h4 style={styles.filterTitle}>Categories</h4>
            <button style={styles.filterItem(category === '')} onClick={() => setParam('category', '')}>All Categories</button>
            {categories.map(cat => (
              <button key={cat} style={styles.filterItem(category === cat)} onClick={() => setParam('category', cat)}>
                {cat}
              </button>
            ))}
          </div>
          <div style={styles.filterGroup}>
            <h4 style={styles.filterTitle}>Sort By</h4>
            {[['', 'Default'], ['newest', 'Newest'], ['price_asc', 'Price: Low to High'], ['price_desc', 'Price: High to Low'], ['rating', 'Top Rated']].map(([val, label]) => (
              <button key={val} style={styles.filterItem(sort === val)} onClick={() => setParam('sort', val)}>{label}</button>
            ))}
          </div>
        </aside>

        {/* Products Grid */}
        <div style={{ flex: 1 }}>
          {loading ? (
            <p className="page-loader">Loading products...</p>
          ) : products.length > 0 ? (
            <>
              <div className="grid-3">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div style={styles.pagination}>
                  {/* Prev Button */}
                  <button
                    style={styles.arrowBtn(page === 1)}
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                  >
                    ← Prev
                  </button>

                  {/* Page Number Buttons */}
                  {Array.from({ length: pages }, (_, i) => i + 1).map(num => (
                    <button
                      key={num}
                      style={styles.pageBtn(num === page)}
                      onClick={() => goToPage(num)}
                    >
                      {num}
                    </button>
                  ))}

                  {/* Next Button */}
                  <button
                    style={styles.arrowBtn(page === pages)}
                    onClick={() => goToPage(page + 1)}
                    disabled={page === pages}
                  >
                    Next →
                  </button>
                </div>
              )}

              {/* Page Info */}
              {pages > 1 && (
                <p style={styles.pageInfo}>
                  Page {page} of {pages} — showing {products.length} of {total} products
                </p>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
              <p style={{ fontSize: 48 }}>😔</p>
              <h3>No products found</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 },
  title: { fontSize: 28, fontFamily: "'Playfair Display', serif", marginBottom: 4 },
  count: { color: '#999', fontSize: 14 },
  layout: { display: 'flex', gap: 32 },
  sidebar: { width: 220, flexShrink: 0 },
  filterGroup: { marginBottom: 28 },
  filterTitle: { fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, color: '#333' },
  filterItem: (active) => ({
    display: 'block', width: '100%', textAlign: 'left',
    padding: '8px 12px', marginBottom: 4, border: 'none', borderRadius: 8,
    background: active ? '#e94560' : 'transparent',
    color: active ? 'white' : '#555',
    fontWeight: active ? 600 : 400,
    fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
  }),
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 36, flexWrap: 'wrap' },
  pageBtn: (active) => ({
    padding: '8px 14px', border: 'none', borderRadius: 8, cursor: 'pointer',
    background: active ? '#e94560' : '#f0f0f0',
    color: active ? 'white' : '#333',
    fontWeight: 700, fontSize: 14, transition: 'all 0.2s',
    minWidth: 38,
  }),
  arrowBtn: (disabled) => ({
    padding: '8px 16px', border: 'none', borderRadius: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? '#e8e8e8' : '#1a1a2e',
    color: disabled ? '#aaa' : 'white',
    fontWeight: 600, fontSize: 13, transition: 'all 0.2s',
    opacity: disabled ? 0.5 : 1,
  }),
  pageInfo: { textAlign: 'center', marginTop: 12, color: '#999', fontSize: 13 },
};
