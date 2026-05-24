import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, Briefcase, Package, TrendingUp, MessageSquare, Calendar, 
  Shield, AlertCircle, DollarSign, Activity, Eye, Trash2, CheckCircle,
  XCircle, Clock, BarChart3, PieChart, TrendingDown
} from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { adminApi, ideasApi, productsApi, communityApi } from '../lib/api';

export function Admin() {
  const { profile } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentIdeas, setRecentIdeas] = useState([]);
  const [recentInvestments, setRecentInvestments] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allIdeas, setAllIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, ideas, investments
  const [error, setError] = useState('');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [statsData, usersData, ideasData, investmentsData, allUsersData, allIdeasData] = await Promise.all([
        adminApi.getStats(),
        adminApi.getRecentUsers(10),
        adminApi.getRecentIdeas(10),
        adminApi.getRecentInvestments(10),
        adminApi.getAllUsers(100),
        ideasApi.getIdeas(100),
      ]);
      
      setStats(statsData.stats);
      setRecentUsers(usersData.users || []);
      setRecentIdeas(ideasData.ideas || []);
      setRecentInvestments(investmentsData.investments || []);
      setAllUsers(allUsersData.users || []);
      setAllIdeas(allIdeasData.ideas || []);
    } catch (error) {
      console.error('Error loading admin data:', error);
      setError('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIdea = async (id) => {
    if (!confirm('Are you sure you want to delete this idea?')) return;
    try {
      await adminApi.deleteIdea(id);
      await loadAdminData();
    } catch (error) {
      console.error('Error deleting idea:', error);
      alert('Failed to delete idea');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminApi.deleteProduct(id);
      await loadAdminData();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  if (profile?.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Activity className="w-12 h-12 animate-spin mx-auto mb-4" style={{ color: 'var(--accent-purple)' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'from-blue-500 to-cyan-500', change: '+12%' },
    { label: 'Entrepreneurs', value: stats?.entrepreneurs || 0, icon: Briefcase, color: 'from-purple-500 to-pink-500', change: '+8%' },
    { label: 'Investors', value: stats?.investors || 0, icon: TrendingUp, color: 'from-green-500 to-teal-500', change: '+15%' },
    { label: 'Dealers', value: stats?.dealers || 0, icon: Package, color: 'from-orange-500 to-amber-500', change: '+5%' },
    { label: 'Total Ideas', value: stats?.totalIdeas || 0, icon: Briefcase, color: 'from-violet-500 to-purple-500', change: '+20%' },
    { label: 'Active Ideas', value: stats?.activeIdeas || 0, icon: Activity, color: 'from-cyan-500 to-blue-500', change: '+10%' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: Package, color: 'from-amber-500 to-yellow-500', change: '+7%' },
    { label: 'Investments', value: stats?.totalInvestments || 0, icon: DollarSign, color: 'from-green-500 to-emerald-500', change: '+25%' },
    { label: 'Investment Amount', value: `$${(stats?.totalInvestmentAmount || 0).toLocaleString()}`, icon: TrendingUp, color: 'from-purple-500 to-pink-500', change: '+30%' },
    { label: 'Messages', value: stats?.totalMessages || 0, icon: MessageSquare, color: 'from-blue-500 to-indigo-500', change: '+18%' },
    { label: 'Events', value: stats?.totalEvents || 0, icon: Calendar, color: 'from-pink-500 to-rose-500', change: '+3%' },
    { label: 'Community Posts', value: stats?.communityPosts || 0, icon: Users, color: 'from-cyan-500 to-teal-500', change: '+22%' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', boxShadow: '0 4px 20px rgba(239,68,68,0.3)' }}
            >
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
              <p style={{ color: 'var(--text-muted)' }}>Monitor and manage platform activity</p>
            </div>
          </div>
        </div>
        <button
          onClick={loadAdminData}
          className="btn-secondary flex items-center gap-2"
        >
          <Activity size={16} />
          Refresh Data
        </button>
      </div>

      {error && (
        <div className="card p-4 flex items-center gap-3" style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.1)' }}>
          <AlertCircle size={20} style={{ color: '#ef4444' }} />
          <p style={{ color: '#fca5a5' }}>{error}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'ideas', label: 'Ideas', icon: Briefcase },
          { id: 'investments', label: 'Investments', icon: DollarSign },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {statCards.map((stat, idx) => (
              <div key={idx} className="card p-5 hover:scale-105 transition-transform duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div 
                    className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${stat.color}`}
                  >
                    <stat.icon size={18} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ 
                    background: stat.change.startsWith('+') ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                    color: stat.change.startsWith('+') ? '#6ee7b7' : '#fca5a5'
                  }}>
                    {stat.change}
                  </span>
                </div>
                <div className="stat-value text-2xl mb-1">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Users */}
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Users size={20} style={{ color: 'var(--accent-cyan)' }} />
                Recent Users
              </h3>
              <div className="space-y-3">
                {recentUsers.slice(0, 5).map(user => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
                        <User size={16} className="text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{user.full_name}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
                      </div>
                    </div>
                    <span className={`badge badge-${user.role === 'entrepreneur' ? 'purple' : user.role === 'investor' ? 'green' : 'amber'}`}>
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Ideas */}
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Briefcase size={20} style={{ color: 'var(--accent-purple)' }} />
                Recent Ideas
              </h3>
              <div className="space-y-3">
                {recentIdeas.slice(0, 5).map(idea => (
                  <div key={idea.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{idea.title}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        ${idea.funding_received?.toLocaleString()} / ${idea.funding_goal?.toLocaleString()}
                      </p>
                    </div>
                    <span className={`badge badge-${idea.status === 'active' ? 'green' : idea.status === 'funded' ? 'cyan' : 'red'}`}>
                      {idea.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4">All Users</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Email</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Role</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Joined</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map(user => (
                  <tr key={user.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td className="py-3 px-4">
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{user.full_name}</p>
                    </td>
                    <td className="py-3 px-4" style={{ color: 'var(--text-secondary)' }}>{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`badge badge-${user.role === 'entrepreneur' ? 'purple' : user.role === 'investor' ? 'green' : 'amber'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ideas Tab */}
      {activeTab === 'ideas' && (
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4">All Ideas</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Title</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Industry</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Funding</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allIdeas.map(idea => (
                  <tr key={idea.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td className="py-3 px-4">
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{idea.title}</p>
                    </td>
                    <td className="py-3 px-4" style={{ color: 'var(--text-secondary)' }}>{idea.industry}</td>
                    <td className="py-3 px-4">
                      <div className="text-sm">
                        <p style={{ color: 'var(--text-primary)' }}>${idea.funding_received?.toLocaleString()}</p>
                        <p style={{ color: 'var(--text-muted)' }}>of ${idea.funding_goal?.toLocaleString()}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`badge badge-${idea.status === 'active' ? 'green' : idea.status === 'funded' ? 'cyan' : 'red'}`}>
                        {idea.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleDeleteIdea(idea.id)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Investments Tab */}
      {activeTab === 'investments' && (
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4">Recent Investments</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Investor</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Idea</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentInvestments.map(investment => (
                  <tr key={investment.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td className="py-3 px-4">
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {investment.investor_id?.full_name || 'Unknown'}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {investment.investor_id?.email}
                      </p>
                    </td>
                    <td className="py-3 px-4" style={{ color: 'var(--text-secondary)' }}>
                      {investment.idea_id?.title || 'Unknown Idea'}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold" style={{ color: 'var(--accent-green)' }}>
                        ${investment.amount?.toLocaleString()}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {new Date(investment.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
