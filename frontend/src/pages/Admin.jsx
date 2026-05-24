import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, Briefcase, Package, TrendingUp, MessageSquare, Calendar, 
  Shield, AlertCircle, DollarSign, Activity, Eye, Trash2, CheckCircle,
  XCircle, Clock, BarChart3, PieChart, TrendingDown, User, UserCheck,
  UserX, Award, Bell, ArrowUp, ArrowDown, MoreHorizontal, Filter,
  Download, RefreshCw, Database, Zap, Target, Star
} from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { adminApi, ideasApi, productsApi, communityApi } from '../lib/api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart as RechartsPieChart, Cell, LineChart, Line, AreaChart, Area, Pie
} from 'recharts';

export function Admin() {
  const { profile, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentIdeas, setRecentIdeas] = useState([]);
  const [recentInvestments, setRecentInvestments] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allIdeas, setAllIdeas] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, ideas, investments, verification
  const [error, setError] = useState('');

  useEffect(() => {
    if (token && profile?.role === 'admin') {
      loadAdminData();
    } else if (profile && profile.role !== 'admin') {
      setError('Admin access required');
      setLoading(false);
    }
  }, [token, profile]);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      setError('');
      
      if (!token) {
        setError('Authentication token not found. Please sign in again.');
        return;
      }

      console.log('Loading admin data with token:', token ? 'Present' : 'Missing');

      // First, migrate admin verification if needed
      try {
        await adminApi.migrateAdminVerification(token);
        console.log('Admin verification migration completed');
      } catch (migrationError) {
        console.log('Migration not needed or already done:', migrationError.message);
      }

      const [statsData, usersData, ideasData, investmentsData, allUsersData, allIdeasData, pendingUsersData] = await Promise.all([
        adminApi.getStats(token).catch(err => {
          console.error('Stats API error:', err);
          return { stats: {} };
        }),
        adminApi.getRecentUsers(token, 10).catch(err => {
          console.error('Recent users API error:', err);
          return { users: [] };
        }),
        adminApi.getRecentIdeas(token, 10).catch(err => {
          console.error('Recent ideas API error:', err);
          return { ideas: [] };
        }),
        adminApi.getRecentInvestments(token, 10).catch(err => {
          console.error('Recent investments API error:', err);
          return { investments: [] };
        }),
        adminApi.getAllUsers(token, 100).catch(err => {
          console.error('All users API error:', err);
          return { users: [] };
        }),
        ideasApi.getIdeas(100).catch(err => {
          console.error('Ideas API error:', err);
          return { ideas: [] };
        }),
        adminApi.getPendingVerificationUsers(token, 50).catch(err => {
          console.error('Pending users API error:', err);
          return { users: [] };
        }),
      ]);
      
      console.log('API Responses:', {
        stats: statsData.stats,
        usersCount: usersData.users?.length,
        ideasCount: ideasData.ideas?.length,
        investmentsCount: investmentsData.investments?.length,
        allUsersCount: allUsersData.users?.length,
        allIdeasCount: allIdeasData.ideas?.length,
        pendingUsersCount: pendingUsersData.users?.length,
      });

      setStats(statsData.stats || {});
      setRecentUsers(usersData.users || []);
      setRecentIdeas(ideasData.ideas || []);
      setRecentInvestments(investmentsData.investments || []);
      setAllUsers(allUsersData.users || []);
      setAllIdeas(allIdeasData.ideas || []);
      setPendingUsers(pendingUsersData.users || []);
    } catch (error) {
      console.error('Error loading admin data:', error);
      if (error.message.includes('401') || error.message.includes('403')) {
        setError('Access denied. Admin privileges required.');
      } else {
        setError('Failed to load admin data: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIdea = async (id) => {
    if (!confirm('Are you sure you want to delete this idea?')) return;
    try {
      await adminApi.deleteIdea(token, id);
      await loadAdminData();
    } catch (error) {
      console.error('Error deleting idea:', error);
      alert('Failed to delete idea');
    }
  };

  const handleVerifyUser = async (id) => {
    try {
      await adminApi.verifyUser(token, id);
      await loadAdminData();
    } catch (error) {
      console.error('Error verifying user:', error);
      alert('Failed to verify user');
    }
  };

  const handleUnverifyUser = async (id) => {
    try {
      await adminApi.unverifyUser(token, id);
      await loadAdminData();
    } catch (error) {
      console.error('Error unverifying user:', error);
      alert('Failed to unverify user');
    }
  };

  // Prepare chart data
  const getUserRoleData = () => {
    if (!stats || (!stats.entrepreneurs && !stats.investors && !stats.dealers)) return [];
    return [
      { name: 'Entrepreneurs', value: stats.entrepreneurs || 0, color: '#8b5cf6' },
      { name: 'Investors', value: stats.investors || 0, color: '#10b981' },
      { name: 'Dealers', value: stats.dealers || 0, color: '#f59e0b' },
    ].filter(item => item.value > 0);
  };

  const getIdeaStatusData = () => {
    if (!allIdeas || allIdeas.length === 0) return [];
    const statusCounts = allIdeas.reduce((acc, idea) => {
      const status = idea.status || 'unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: count,
      color: status === 'active' ? '#10b981' : status === 'funded' ? '#06b6d4' : '#ef4444'
    }));
  };

  const getMonthlyGrowthData = () => {
    // Mock data for demonstration - in real app, this would come from backend
    return [
      { month: 'Jan', users: 45, ideas: 12, investments: 8 },
      { month: 'Feb', users: 52, ideas: 18, investments: 12 },
      { month: 'Mar', users: 61, ideas: 25, investments: 15 },
      { month: 'Apr', users: 78, ideas: 32, investments: 22 },
      { month: 'May', users: 89, ideas: 41, investments: 28 },
      { month: 'Jun', users: 95, ideas: 48, investments: 35 },
    ];
  };

  const getInvestmentTrendData = () => {
    // Mock data for demonstration
    return [
      { month: 'Jan', amount: 125000 },
      { month: 'Feb', amount: 180000 },
      { month: 'Mar', amount: 220000 },
      { month: 'Apr', amount: 290000 },
      { month: 'May', amount: 350000 },
      { month: 'Jun', amount: 420000 },
    ];
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminApi.deleteProduct(token, id);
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
    { 
      label: 'Total Users', 
      value: stats?.totalUsers || 0, 
      icon: Users, 
      color: 'from-blue-500 to-cyan-500', 
      change: '+12.5%',
      trend: 'up',
      period: 'vs last 7 days'
    },
    { 
      label: 'Entrepreneurs', 
      value: stats?.entrepreneurs || 0, 
      icon: Briefcase, 
      color: 'from-purple-500 to-pink-500', 
      change: '+8.3%',
      trend: 'up',
      period: 'vs last 7 days'
    },
    { 
      label: 'Investors', 
      value: stats?.investors || 0, 
      icon: TrendingUp, 
      color: 'from-green-500 to-teal-500', 
      change: '+15.2%',
      trend: 'up',
      period: 'vs last 7 days'
    },
    { 
      label: 'Total Ideas', 
      value: stats?.totalIdeas || 0, 
      icon: Target, 
      color: 'from-amber-500 to-orange-500', 
      change: '+20.1%',
      trend: 'up',
      period: 'vs last 7 days'
    },
    { 
      label: 'Investments', 
      value: stats?.totalInvestments || 0, 
      icon: DollarSign, 
      color: 'from-cyan-500 to-blue-500', 
      change: '+26.3%',
      trend: 'up',
      period: 'vs last 7 days'
    },
    { 
      label: 'Investment Amount', 
      value: `$${((stats?.totalInvestmentAmount || 0) / 1000000).toFixed(2)}M`, 
      icon: Star, 
      color: 'from-pink-500 to-rose-500', 
      change: '+30.4%',
      trend: 'up',
      period: 'vs last 7 days'
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', boxShadow: '0 4px 20px rgba(239,68,68,0.3)' }}
            >
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-slate-400">Monitor and manage platform activity</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700">
            <Calendar size={16} className="text-slate-400" />
            <span className="text-sm text-slate-300">May 17 - May 24, 2025</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-600 text-slate-300 transition-colors">
            <Download size={16} />
            Export Report
          </button>
          <button
            onClick={loadAdminData}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          <button
            onClick={async () => {
              try {
                const debug = await adminApi.debugDatabaseStatus(token);
                console.log('Database Debug Info:', debug);
                alert(`Database Status: ${debug.databaseConnected ? 'Connected' : 'Disconnected'}\nProfiles: ${debug.counts?.profiles || 0}\nIdeas: ${debug.counts?.ideas || 0}\nInvestments: ${debug.counts?.investments || 0}`);
              } catch (error) {
                console.error('Debug error:', error);
                alert('Debug failed: ' + error.message);
              }
            }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-600 text-slate-300 transition-colors"
          >
            <Database size={16} />
            Debug DB
          </button>
        </div>
      </div>

      {error && (
        <div className="mx-6 mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg flex items-center gap-3">
          <AlertCircle size={20} className="text-red-400" />
          <p className="text-red-300">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Activity className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-500" />
            <p className="text-slate-400">Loading admin dashboard...</p>
          </div>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statCards.map((stat, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:bg-slate-800/70 transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${stat.color}`}
                  >
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    {stat.trend === 'up' ? (
                      <ArrowUp size={12} className="text-green-400" />
                    ) : (
                      <ArrowDown size={12} className="text-red-400" />
                    )}
                    <span className={stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-300">{stat.label}</div>
                  <div className="text-xs text-slate-500">{stat.period}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Platform Growth Overview */}
            <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Platform Growth Overview</h3>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <span>Last 7 Days</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={getMonthlyGrowthData()}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorIdeas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInvestments" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Area type="monotone" dataKey="users" stackId="1" stroke="#3b82f6" fill="url(#colorUsers)" />
                  <Area type="monotone" dataKey="ideas" stackId="1" stroke="#10b981" fill="url(#colorIdeas)" />
                  <Area type="monotone" dataKey="investments" stackId="1" stroke="#f59e0b" fill="url(#colorInvestments)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Users by Role */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Users by Role</h3>
                <button className="text-blue-400 text-sm hover:text-blue-300">View All</button>
              </div>
              {getUserRoleData().length > 0 ? (
                <>
                  <div className="flex items-center justify-center mb-4">
                    <ResponsiveContainer width="100%" height={200}>
                      <RechartsPieChart>
                        <Pie
                          data={getUserRoleData()}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {getUserRoleData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center mb-4">
                    <div className="text-2xl font-bold text-white">{stats?.totalUsers || 0}</div>
                    <div className="text-sm text-slate-400">Total Users</div>
                  </div>
                  <div className="space-y-3">
                    {getUserRoleData().map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-sm text-slate-300">{item.name}</span>
                        </div>
                        <div className="text-sm font-medium text-white">
                          {item.value} ({((item.value / (stats?.totalUsers || 1)) * 100).toFixed(1)}%)
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <Users size={48} className="mx-auto mb-2 opacity-50" />
                  <p>No user data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity & Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Recent Activity */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                <button 
                  onClick={() => setActiveTab('users')}
                  className="text-blue-400 text-sm hover:text-blue-300"
                >
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentUsers.slice(0, 4).map((user, index) => (
                  <div key={user.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <User size={14} className="text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{user.full_name} joined</p>
                      <p className="text-xs text-slate-400">
                        {new Date(user.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                {recentIdeas.slice(0, 2).map((idea, index) => (
                  <div key={idea.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Briefcase size={14} className="text-green-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">New idea: {idea.title}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(idea.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                {recentInvestments.slice(0, 2).map((investment, index) => (
                  <div key={investment.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <DollarSign size={14} className="text-purple-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        Investment: ${investment.amount?.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(investment.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideas by Category */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Ideas by Category</h3>
                <button className="text-blue-400 text-sm hover:text-blue-300">View All</button>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Technology', value: 680, color: '#8b5cf6' },
                  { name: 'Healthcare', value: 420, color: '#10b981' },
                  { name: 'Education', value: 310, color: '#f59e0b' },
                  { name: 'Finance', value: 230, color: '#ef4444' },
                  { name: 'E-commerce', value: 163, color: '#06b6d4' },
                ].map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-300">{category.name}</span>
                      <span className="text-sm font-medium text-white">{category.value}</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          backgroundColor: category.color, 
                          width: `${(category.value / 680) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Investments */}
            <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Top Investments</h3>
                <button className="text-blue-400 text-sm hover:text-blue-300">View All</button>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Smart Education Platform', investor: 'Michael Lee', amount: 250000, avatar: '🎓' },
                  { name: 'AI Healthcare Assistant', investor: 'Sarah Johnson', amount: 200000, avatar: '🏥' },
                  { name: 'FinTech Analytics Tool', investor: 'David Brown', amount: 150000, avatar: '📊' },
                  { name: 'Green Energy Solution', investor: 'Emily White', amount: 125000, avatar: '🌱' },
                  { name: 'E-commerce AI Suite', investor: 'James Wilson', amount: 100000, avatar: '🛒' },
                ].map((investment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg">
                        {investment.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{investment.name}</p>
                        <p className="text-xs text-slate-400">by {investment.investor}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-400">${investment.amount.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
