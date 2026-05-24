import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { productsApi } from '../lib/api';
import { Package, Plus, DollarSign, Tag, Edit2, Trash2, Sparkles } from 'lucide-react';

export function MyProducts() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadProducts();
  }, [profile]);

  const loadProducts = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const { products } = await productsApi.getProductsByDealer(profile.id);
      setProducts(products || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product?')) return;
    setDeletingId(productId);
    try {
      await productsApi.deleteProduct(productId);
      await loadProducts();
    } catch (err) {
      console.error('Failed to delete product:', err);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow"
          style={{ background: 'var(--gradient-brand)' }}
        >
          <Sparkles size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>
          Loading your products...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1
            className="text-3xl font-black mb-1"
            style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
          >
            My Products
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Manage your dealer products and inventory.
          </p>
        </div>
        <button onClick={() => navigate('/add-product')} className="btn-primary">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div
          className="rounded-2xl p-16 flex flex-col items-center text-center"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
        >
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}
          >
            <Package size={32} style={{ color: '#fcd34d' }} />
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            No Products Yet
          </h3>
          <p className="mb-6 text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            Add your first product to start connecting with entrepreneurs and clients.
          </p>
          <button onClick={() => navigate('/add-product')} className="btn-primary">
            <Plus size={15} /> Add First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="rounded-2xl overflow-hidden transition-all duration-300 group"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(245,158,11,0.06)';
                e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(245,158,11,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Product image / banner */}
              <div
                className="h-36 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, hsl(${i * 55}, 50%, 14%), hsl(${i * 55 + 60}, 45%, 11%))`,
                }}
              >
                {product.image_urls?.[0] ? (
                  <img
                    src={product.image_urls[0]}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Package size={42} style={{ color: `hsl(${i * 55}, 70%, 55%)` }} />
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3
                  className="font-bold text-sm mb-1 truncate"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-xs mb-3 line-clamp-2 leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {product.description || 'No description provided.'}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span
                    className="flex items-center gap-1 text-sm font-bold"
                    style={{ color: '#fcd34d' }}
                  >
                    <DollarSign size={13} />
                    {Number(product.price || 0).toLocaleString()}
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-lg"
                    style={{
                      background: 'rgba(245,158,11,0.1)',
                      border: '1px solid rgba(245,158,11,0.2)',
                      color: '#fbbf24',
                    }}
                  >
                    <Tag size={10} />
                    MOQ {product.moq || 1}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/add-product')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                    style={{
                      background: 'rgba(124,58,237,0.15)',
                      border: '1px solid rgba(124,58,237,0.3)',
                      color: '#c4b5fd',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(124,58,237,0.28)';
                      e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(124,58,237,0.15)';
                      e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)';
                    }}
                  >
                    <Edit2 size={12} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={deletingId === product.id}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 disabled:opacity-50"
                    style={{
                      background: 'rgba(239,68,68,0.1)',
                      border: '1px solid rgba(239,68,68,0.2)',
                      color: '#fca5a5',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(239,68,68,0.2)';
                      e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
                      e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)';
                    }}
                  >
                    <Trash2 size={12} />
                    {deletingId === product.id ? '...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
