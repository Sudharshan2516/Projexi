import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Package, Plus, DollarSign, Users, TrendingUp,
  ChevronRight, Sparkles, Activity, ShoppingBag, Handshake
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { productsApi, connectionsApi } from '../../lib/api';

export function DealerDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeDeals: 0,
    totalRevenue: 0,
    connections: 0,
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadDashboardData(); }, [profile]);

  const loadDashboardData = async () => {
    if (!profile) return;
    try {
      const { products } = await productsApi.getProductsByDealer(profile.id);
      let connections = [];
      try {
        const data = await connectionsApi.getConnections(profile.id);
        connections = Array.isArray(data) ? data : (data?.connections || []);
      } catch {}
      const acceptedConnections = connections.filter(c => c.status === 'accepted');

      setProducts((products || []).slice(0, 6));
      setStats(prev => ({
        ...prev,
        totalProducts: (products || []).length,
        connections: acceptedConnections.length,
      }));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Active Products', value: stats.totalProducts, icon: Package, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
    { label: 'Active Deals', value: stats.activeDeals, icon: TrendingUp, color: 'from-green-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'from-cyan-500 to-blue-600', glow: 'rgba(6,182,212,0.3)' },
    { label: 'Connections', value: stats.connections, icon: Users, color: 'from-violet-500 to-purple-600', glow: 'rgba(124,58,237,0.3)' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'var(--gradient-brand)' }}>
          <Sparkles size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading dealer hub...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-black mb-1" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
            Dealer Hub
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your products, deals, and client connections</p>
        </div>
        <button onClick={() => navigate('/add-product')} className="btn-primary">
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 transition-all duration-300 animate-slide-up cursor-pointer"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)', animationDelay: `${i * 0.1}s`, animationFillMode: 'both' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 30px ${stat.glow}`}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-card)'}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-black mb-1" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>{stat.value}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Products Grid */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Activity size={18} style={{ color: 'var(--accent-amber)' }} />
            Your Products
          </h2>
          <button onClick={() => navigate('/my-products')} className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--accent-cyan)' }}>
            View All <ChevronRight size={12} />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <Package size={32} style={{ color: '#fcd34d' }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Products Yet</h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>Add your first product to start connecting with clients</p>
            <button onClick={() => navigate('/add-product')} className="btn-primary">
              <Plus size={15} /> Add First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
            {products.map((product, i) => (
              <div
                key={product.id}
                className="rounded-xl overflow-hidden cursor-pointer transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onClick={() => navigate(`/my-products`)}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.07)'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
              >
                <div className="h-28 flex items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${i * 55}, 55%, 18%), hsl(${i * 55 + 60}, 50%, 15%))` }}>
                  {product.image_urls?.[0] ? (
                    <img src={product.image_urls[0]} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <Package size={36} style={{ color: `hsl(${i * 55}, 70%, 60%)` }} />
                  )}
                </div>
                <div className="p-3">
                  <p className="font-bold text-sm mb-1 truncate" style={{ color: 'var(--text-primary)' }}>{product.name}</p>
                  <p className="text-xs mb-2 line-clamp-1" style={{ color: 'var(--text-muted)' }}>{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold" style={{ color: '#fcd34d' }}>${Number(product.price || 0).toLocaleString()}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>MOQ {product.moq || 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: 'Find Clients',
            desc: 'Connect with entrepreneurs and startups looking for materials and services',
            icon: ShoppingBag,
            path: '/find-clients',
            gradient: 'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(16,185,129,0.07))',
            border: 'rgba(6,182,212,0.3)',
            btnGrad: 'linear-gradient(135deg, #06b6d4, #10b981)',
          },
          {
            title: 'Partnerships',
            desc: 'View partnership requests and manage your business connections',
            icon: Handshake,
            path: '/partnerships',
            gradient: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(6,182,212,0.07))',
            border: 'rgba(124,58,237,0.3)',
            btnGrad: 'var(--gradient-brand)',
          },
        ].map(card => (
          <div key={card.title} className="rounded-2xl p-6" style={{ background: card.gradient, border: `1px solid ${card.border}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: card.btnGrad }}>
              <card.icon size={18} className="text-white" />
            </div>
            <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
            <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>{card.desc}</p>
            <button onClick={() => navigate(card.path)} className="flex items-center gap-2 py-2.5 px-5 rounded-xl text-sm font-bold text-white" style={{ background: card.btnGrad }}>
              Explore <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
