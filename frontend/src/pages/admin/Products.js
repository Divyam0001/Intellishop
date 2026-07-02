import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../utils/api';
import { toast } from 'react-toastify';

const INITIAL_FORM = { name: '', description: '', price: '', originalPrice: '', category: '', brand: '', stock: '', images: [''], featured: false, tags: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);

  const fetchProducts = () => {
    setLoading(true);
    getProducts({ limit: 100 }).then(r => setProducts(r.data.products)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => { setForm(INITIAL_FORM); setEditProduct(null); setShowModal(true); };
  const openEdit = (p) => {
    setForm({ ...p, images: p.images?.length ? p.images : [''], originalPrice: p.originalPrice || '', tags: p.tags?.join(', ') || '' });
    setEditProduct(p);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = { ...form, price: Number(form.price), stock: Number(form.stock), originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined, images: form.images.filter(Boolean), tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [] };
      if (editProduct) await updateProduct(editProduct._id, data);
      else await createProduct(data);
      toast.success(editProduct ? 'Product updated!' : 'Product created!');
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch (err) {
      toast.error('Error deleting product');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}><span style={{ color: '#e94560' }}>INTELLI</span>SHOP</div>
        <nav style={styles.nav}>
          {[['📊', 'Dashboard', '/admin'], ['📦', 'Products', '/admin/products'], ['🛒', 'Orders', '/admin/orders'], ['👥', 'Users', '/admin/users'], ['🏠', 'Back to Store', '/']].map(([icon, label, path]) => (
            <Link key={path} to={path} style={{ ...styles.navItem, ...(path === '/admin/products' ? styles.navActive : {}) }}>{icon} {label}</Link>
          ))}
        </nav>
      </div>

      <div style={styles.main}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26 }}>Products ({products.length})</h1>
          <button className="btn-primary" onClick={openCreate}>+ Add Product</button>
        </div>

        {loading ? <p className="page-loader">Loading...</p> : (
          <div style={styles.tableCard}>
            <table style={styles.table}>
              <thead>
                <tr>{['Image', 'Name', 'Category', 'Price', 'Stock', 'Featured', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td style={styles.td}>
                      <img src={p.images?.[0] || `https://placehold.co/40x40/1a1a2e/white?text=${p.name[0]}`} alt={p.name} style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }} onError={e => { e.target.src = `https://placehold.co/40x40/1a1a2e/white?text=${p.name[0]}`; }} />
                    </td>
                    <td style={{ ...styles.td, fontWeight: 600 }}>{p.name}</td>
                    <td style={styles.td}><span className="badge badge-blue">{p.category}</span></td>
                    <td style={styles.td}>₹{p.price.toLocaleString()}</td>
                    <td style={styles.td}><span style={{ color: p.stock > 0 ? '#22c55e' : '#e94560', fontWeight: 600 }}>{p.stock}</span></td>
                    <td style={styles.td}>{p.featured ? '⭐' : '-'}</td>
                    <td style={styles.td}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button style={styles.editBtn} onClick={() => openEdit(p)}>Edit</button>
                        <button style={styles.deleteBtn} onClick={() => handleDelete(p._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={styles.overlay} onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>{editProduct ? 'Edit Product' : 'Create New Product'}</h3>
            <form onSubmit={handleSave} style={styles.formGrid}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={styles.label}>Product Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="iPhone 15 Pro" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={styles.label}>Description *</label>
                <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required style={{ resize: 'vertical', width: '100%', padding: '10px 14px', border: '1.5px solid #e8e8e8', borderRadius: 8, fontFamily: 'inherit' }} />
              </div>
              <div>
                <label style={styles.label}>Price (₹) *</label>
                <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required min={0} />
              </div>
              <div>
                <label style={styles.label}>Original Price (₹)</label>
                <input type="number" value={form.originalPrice} onChange={e => setForm({ ...form, originalPrice: e.target.value })} min={0} />
              </div>
              <div>
                <label style={styles.label}>Category *</label>
                <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required placeholder="Electronics" />
              </div>
              <div>
                <label style={styles.label}>Brand</label>
                <input value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="Apple" />
              </div>
              <div>
                <label style={styles.label}>Stock *</label>
                <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required min={0} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} style={{ width: 'auto' }} />
                <label htmlFor="featured" style={{ fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>Featured Product</label>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={styles.label}>Image URLs (one per line)</label>
                <textarea rows={2} value={form.images.join('\n')} onChange={e => setForm({ ...form, images: e.target.value.split('\n') })} placeholder="https://example.com/image.jpg" style={{ resize: 'vertical', width: '100%', padding: '10px 14px', border: '1.5px solid #e8e8e8', borderRadius: 8, fontFamily: 'inherit', fontSize: 13 }} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={styles.label}>Tags (comma separated)</label>
                <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="smartphone, flagship, ios" />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" style={{ padding: '10px 24px' }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ padding: '10px 24px' }} disabled={saving}>{saving ? 'Saving...' : editProduct ? 'Update Product' : 'Create Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', background: '#f5f7fb' },
  sidebar: { width: 240, background: '#1a1a2e', flexShrink: 0, padding: '24px 0' },
  sidebarLogo: { color: 'white', fontSize: 18, fontWeight: 700, letterSpacing: 2, fontFamily: "'Playfair Display', serif", padding: '0 24px 32px' },
  nav: { display: 'flex', flexDirection: 'column' },
  navItem: { color: 'rgba(255,255,255,0.7)', padding: '12px 24px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 10 },
  navActive: { background: 'rgba(233,69,96,0.2)', color: '#e94560', borderRight: '3px solid #e94560' },
  main: { flex: 1, padding: 32, overflow: 'auto' },
  tableCard: { background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.5, padding: '14px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' },
  td: { padding: '12px 16px', fontSize: 13, color: '#333', borderBottom: '1px solid #f8f8f8' },
  editBtn: { background: '#eff6ff', color: '#3b82f6', border: 'none', padding: '5px 10px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  deleteBtn: { background: '#fff0f3', color: '#e94560', border: 'none', padding: '5px 10px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: 20 },
  modal: { background: 'white', borderRadius: 16, padding: 32, width: '100%', maxWidth: 680, maxHeight: '90vh', overflowY: 'auto' },
  modalTitle: { fontFamily: "'Playfair Display', serif", fontSize: 20, marginBottom: 24 },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  label: { display: 'block', fontSize: 11, fontWeight: 700, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
};
