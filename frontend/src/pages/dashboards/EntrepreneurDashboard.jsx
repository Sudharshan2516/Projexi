import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Plus, Eye, TrendingUp, DollarSign, Users, Zap,
  Lightbulb, GitBranch, ChevronRight, Sparkles, Target, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ideasApi, connectionsApi } from '../../lib/api';

export function EntrepreneurDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [stats, setStats] = useState({
    totalIdeas: 0,
    totalViews: 0,
    totalFunding: 0,
    activeConnections: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadDashboardData(); }, [profile]);

  const loadDashboardData = async () => {
    if (!profile) return;
    try {
      // Fetch ideas directly for this entrepreneur
      const { ideas } = await ideasApi.getIdeasByEntrepreneur(profile.id, 50);
      console.log('Entrepreneur ideas:', ideas);
      
      let connections = [];
      try {
        const data = await connectionsApi.getConnections(profile.id);
        connections = Array.isArray(data) ? data : (data?.connections || []);
      } catch {}
      const acceptedConnections = connections.filter(c => c.status === 'accepted');

      setIdeas((ideas || []).slice(0, 5));
      setStats({
        totalIdeas: (ideas || []).length,
        totalViews: (ideas || []).reduce((sum, idea) => sum + (idea.views || 0), 0),
        totalFunding: (ideas || []).reduce((sum, idea) => sum + (Number(idea.funding_received) || 0), 0),
        activeConnections: acceptedConnections.length,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Ideas', value: stats.totalIdeas, icon: Lightbulb, color: 'from-violet-500 to-purple-600', glow: 'rgba(124,58,237,0.3)' },
    { label: 'Total Views', value: stats.totalViews, icon: Eye, color: 'from-cyan-500 to-blue-600', glow: 'rgba(6,182,212,0.3)' },
    { label: 'Funding Raised', value: `$${stats.totalFunding.toLocaleString()}`, icon: DollarSign, color: 'from-green-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
    { label: 'Connections', value: stats.activeConnections, icon: Users, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'var(--gradient-brand)' }}>
          <Sparkles size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-black mb-1" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
            Entrepreneur Hub
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your ideas, track funding, and grow your network</p>
        </div>
        <button
          onClick={() => navigate('/post-idea')}
          className="btn-primary"
        >
          <Plus size={18} />
          Post New Idea
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 transition-all duration-300 animate-slide-up"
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

      {/* Recent Ideas */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Activity size={18} style={{ color: 'var(--accent-purple)' }} />
            Recent Ideas
          </h2>
          <button
            onClick={() => navigate('/my-ideas')}
            className="text-xs font-semibold flex items-center gap-1 transition-colors duration-200"
            style={{ color: 'var(--accent-cyan)' }}
          >
            View All <ChevronRight size={12} />
          </button>
        </div>

        {ideas.length === 0 ? (
          <div className="p-16 text-center">
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <Lightbulb size={32} style={{ color: '#a78bfa' }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Ideas Yet</h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Start by posting your first idea to attract investors
            </p>
            <button onClick={() => navigate('/post-idea')} className="btn-primary">
              <Plus size={15} /> Post Your First Idea
            </button>
          </div>
        ) : (
          <div>
            {ideas.map((idea, i) => {
              const pct = idea.funding_goal ? Math.min(100, (Number(idea.funding_received) / Number(idea.funding_goal)) * 100) : 0;
              return (
                <div
                  key={idea.id}
                  className="px-6 py-4 flex items-center gap-4 cursor-pointer transition-all duration-200 group"
                  style={{ borderBottom: i < ideas.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
                  onClick={() => navigate(`/ideas/${idea.id}`)}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm"
                    style={{
                      background: `linear-gradient(135deg, hsl(${i * 50 + 220}, 70%, 40%), hsl(${i * 50 + 280}, 70%, 35%))`,
                      color: 'white',
                    }}
                  >
                    {idea.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{idea.title}</h3>
                      <span
                        className="badge text-xs flex-shrink-0"
                        style={{
                          background: idea.status === 'active' ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.06)',
                          border: `1px solid ${idea.status === 'active' ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.1)'}`,
                          color: idea.status === 'active' ? '#6ee7b7' : 'var(--text-muted)',
                        }}
                      >
                        {idea.status || 'active'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span>{idea.industry}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Eye size={11} /> {idea.views || 0}</span>
                      <span>·</span>
                      <span>${Number(idea.funding_received || 0).toLocaleString()} raised</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p
                      className="text-xl font-black"
                      style={{
                        color: pct >= 70 ? '#6ee7b7' : pct >= 40 ? '#67e8f9' : '#a78bfa',
                        fontFamily: 'Syne, sans-serif',
                      }}
                    >
                      {pct.toFixed(0)}%
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>funded</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Find Investors',
            desc: 'AI-matched investors based on your industry and funding range',
            icon: TrendingUp,
            path: '/find-investors',
            gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            border: 'rgba(124,58,237,0.3)',
            btnColor: 'var(--gradient-brand)',
          },
          {
            title: 'Skill Matcher',
            desc: 'Find co-founders and partners who fill your skill gaps perfectly',
            icon: GitBranch,
            path: '/skill-match',
            gradient: 'linear-gradient(135deg, rgba(236,72,153,0.12), rgba(124,58,237,0.08))',
            border: 'rgba(236,72,153,0.3)',
            btnColor: 'linear-gradient(135deg, #ec4899, #7c3aed)',
          },
          {
            title: 'Join Community',
            desc: 'Connect with fellow entrepreneurs and share your journey',
            icon: Users,
            path: '/community',
            gradient: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.06))',
            border: 'rgba(16,185,129,0.3)',
            btnColor: 'linear-gradient(135deg, #10b981, #06b6d4)',
          },
        ].map(card => (
          <div
            key={card.title}
            className="rounded-2xl p-6 flex flex-col"
            style={{ background: card.gradient, border: `1px solid ${card.border}` }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: card.btnColor }}
            >
              <card.icon size={18} className="text-white" />
            </div>
            <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
            <p className="text-sm mb-5 flex-1" style={{ color: 'var(--text-secondary)' }}>{card.desc}</p>
            <button
              onClick={() => navigate(card.path)}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{ background: card.btnColor }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Explore <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
