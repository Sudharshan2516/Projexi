import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Briefcase, DollarSign, Target, TrendingUp, ChevronRight,
  Brain, Activity, Sparkles, Star, BarChart2, Eye
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { investmentsApi, ideasApi } from '../../lib/api';

export function InvestorDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    activeInvestments: 0,
    totalInvested: 0,
    opportunities: 0,
    portfolioValue: 0,
  });
  const [recentIdeas, setRecentIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadDashboardData(); }, [profile]);

  const loadDashboardData = async () => {
    if (!profile) return;
    try {
      const { investments } = await investmentsApi.getInvestmentsByInvestor(profile.id);
      const { ideas } = await ideasApi.getIdeas(50);
      const activeIdeas = (ideas || []).filter(i => i.status === 'active' || !i.status);

      if (investments) {
        const totalInvested = investments.reduce((sum, inv) => sum + Number(inv.amount), 0);
        setStats(prev => ({ ...prev, activeInvestments: investments.length, totalInvested }));
      }
      if (activeIdeas) {
        setRecentIdeas(activeIdeas.slice(0, 6));
        setStats(prev => ({ ...prev, opportunities: activeIdeas.length }));
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Active Investments', value: stats.activeInvestments, icon: Briefcase, color: 'from-cyan-500 to-blue-600', glow: 'rgba(6,182,212,0.3)' },
    { label: 'Total Invested', value: `$${stats.totalInvested.toLocaleString()}`, icon: DollarSign, color: 'from-green-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
    { label: 'New Opportunities', value: stats.opportunities, icon: Target, color: 'from-violet-500 to-purple-600', glow: 'rgba(124,58,237,0.3)' },
    { label: 'Portfolio Value', value: `$${stats.portfolioValue.toLocaleString()}`, icon: BarChart2, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'var(--gradient-brand)' }}>
          <Sparkles size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading investor dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black mb-1" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
          Investor Hub
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Discover opportunities and manage your growing portfolio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 transition-all duration-300 animate-slide-up cursor-pointer"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
              animationDelay: `${i * 0.1}s`,
              animationFillMode: 'both',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 30px ${stat.glow}`}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-card)'}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-black mb-1" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
              {stat.value}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Opportunities Grid */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Activity size={18} style={{ color: 'var(--accent-cyan)' }} />
            Live Opportunities
          </h2>
          <button onClick={() => navigate('/opportunities')} className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--accent-cyan)' }}>
            View All <ChevronRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          {recentIdeas.length === 0 ? (
            <div className="col-span-2 p-12 text-center">
              <Target size={40} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No active opportunities right now</p>
            </div>
          ) : recentIdeas.map((idea, i) => {
            const pct = Math.min(100, (Number(idea.funding_received || 0) / Math.max(1, Number(idea.funding_goal || 1))) * 100);
            return (
              <div
                key={idea.id}
                className="rounded-xl p-4 cursor-pointer transition-all duration-300 group"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onClick={() => navigate(`/ideas/${idea.id}`)}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(124,58,237,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, hsl(${i * 60}, 65%, 40%), hsl(${i * 60 + 60}, 65%, 35%))` }}
                  >
                    {idea.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{idea.title}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{idea.industry}</p>
                  </div>
                  <span className="text-sm font-black" style={{ color: pct >= 70 ? '#6ee7b7' : '#a78bfa', fontFamily: 'Syne, sans-serif' }}>
                    {pct.toFixed(0)}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>${Number(idea.funding_goal || 0).toLocaleString()} goal</span>
                  <span className="flex items-center gap-1"><Eye size={11} /> {idea.views || 0}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: 'AI Matchmaking',
            desc: 'Get personalized startup recommendations powered by AI matching algorithms',
            icon: Brain,
            path: '/recommendations',
            gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            border: 'rgba(124,58,237,0.3)',
            btnGrad: 'var(--gradient-brand)',
          },
          {
            title: 'Portfolio Analytics',
            desc: 'Track your investments, returns, and portfolio performance over time',
            icon: TrendingUp,
            path: '/portfolio',
            gradient: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.07))',
            border: 'rgba(16,185,129,0.3)',
            btnGrad: 'linear-gradient(135deg, #10b981, #06b6d4)',
          },
        ].map(card => (
          <div
            key={card.title}
            className="rounded-2xl p-6"
            style={{ background: card.gradient, border: `1px solid ${card.border}` }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: card.btnGrad }}>
              <card.icon size={18} className="text-white" />
            </div>
            <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
            <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>{card.desc}</p>
            <button
              onClick={() => navigate(card.path)}
              className="flex items-center gap-2 py-2.5 px-5 rounded-xl text-sm font-bold text-white"
              style={{ background: card.btnGrad }}
            >
              Explore <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
