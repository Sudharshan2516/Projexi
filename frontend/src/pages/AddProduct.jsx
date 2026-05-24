import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { productsApi } from '../lib/api';
import { Package } from 'lucide-react';

export function AddProduct() {
  const navigate = useNavigate();
  const { profile } = useAuth();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [moq, setMoq] = useState('1');
  const [imageUrls, setImageUrls] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile) return;

    setLoading(true);
    setError(null);

    try {
      const images = imageUrls
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      await productsApi.createProduct({
        dealer_id: profile.id,
        name,
        description,
        price: Number(price) || 0,
        moq: Number(moq) || 1,
        image_urls: images,
      });

      navigate('/my-products');
    } catch (err) {
      setError(err.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}>
          <Package size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#ffffff' }}>Add Product</h1>
          <p className="text-sm" style={{ color: '#94a3b8' }}>Create a new product listing.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        {error && (
          <div className="p-3 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}>{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#cbd5e1' }}>Product Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input-field"
            placeholder="e.g., Industrial Air Compressor"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#cbd5e1' }}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="input-field resize-none"
            rows={4}
            placeholder="Describe the product, specs, warranty, etc."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#cbd5e1' }}>Price (USD)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="input-field"
              placeholder="1000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#cbd5e1' }}>MOQ</label>
            <input
              type="number"
              min="1"
              step="1"
              value={moq}
              onChange={(e) => setMoq(e.target.value)}
              required
              className="input-field"
              placeholder="1"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#cbd5e1' }}>Image URLs</label>
          <input
            type="text"
            value={imageUrls}
            onChange={(e) => setImageUrls(e.target.value)}
            className="input-field"
            placeholder="Comma-separated URLs (optional)"
          />
          <p className="text-xs mt-1.5" style={{ color: '#64748b' }}>Separate multiple URLs with commas.</p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Saving...' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
