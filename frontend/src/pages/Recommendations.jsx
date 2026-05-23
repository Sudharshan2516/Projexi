import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ideasApi } from '../lib/api';
import {
  Sparkles, TrendingUp, DollarSign, Zap, Target, ChevronRight,
  Brain, Activity, BarChart2, Flame, Star, AlertCircle
} from 'lucide-react';

// AI scoring engine
function scoreIdea(idea, investorProfile) {
  let score = 0;

  // Funding gap score (ideas needing more funding score higher)
  const fundingRatio = (Number(idea.funding_received) || 0) / Math.max(1, Number(idea.funding_goal) || 1);
  const gapScore = (1 - fundingRatio) * 35;
  score += gapScore;

  // Sector preference (simulated based on role + industry keywords)
  const hotSectors = ['fintech', 'healthtech', 'saas', 'ai', 'edtech', 'ecommerce', 'agritech', 'cleantech'];
  const industry = (idea.industry || '').toLowerCase();
  if (hotSectors.some(s => industry.includes(s))) score += 25;
  else score += 10;

  // Recency score (newer ideas rank higher)
  const daysSinceCreated = idea.created_at
    ? (Date.now() - new Date(idea.created_at).getTime()) / (1000 * 60 * 60 * 24)
    : 30;
  score += Math.max(0, 20 - daysSinceCreated * 0.5);

  // Traction (views as proxy)
  const views = Number(idea.views) || 0;
  score += Math.min(15, views * 0.5);

  // Description quality
  if (idea.description && idea.description.length > 100) score += 5;

  return Math.min(98, Math.round(score));
}

function MatchScoreRing({ score }) {
  const circumference = 2 * Math.PI * 28;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#06b6d4' : '#f59e0b';

  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
        <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        <circle
          cx="40" cy="40" r="28"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-base font-black leading-none" style={{ color, fontFamily: 'Syne, sans-serif' }}>
          {score}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>%</span>
      </div>
    </div>
  );
}

function IdeaMatchCard({ idea, score, index }) {
  const navigate = useNavigate();
  const pct = Math.min(100, (Number(idea.funding_received) / Math.max(1, Number(idea.funding_goal))) * 100);
  const isHot = score >= 80;
  const isSector = score >= 65;

  return (
    <div
      className="card p-6 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
    >
      <div className="flex items-start gap-4 mb-4">
        <MatchScoreRing score={score} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {isHot && (
              <span className="badge badge-amber flex items-center gap-1">
                <Flame size={11} /> Hot Match
              </span>
            )}
            {isSector && !isHot && (
              <span className="badge badge-cyan flex items-center gap-1">
                <Star size={11} /> Good Fit
              </span>
            )}
            <span className="badge badge-purple">{idea.industry || 'General'}</span>
          </div>
          <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
            {idea.title}
          </h3>
          <p className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
            {idea.description || 'No description provided.'}
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}
        >
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Goal</p>
          <p className="text-sm font-bold" style={{ color: '#6ee7b7' }}>
            ${Number(idea.funding_goal || 0).toLocaleString()}
          </p>
        </div>
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.15)' }}
        >
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Raised</p>
          <p className="text-sm font-bold" style={{ color: '#67e8f9' }}>
            ${Number(idea.funding_received || 0).toLocaleString()}
          </p>
        </div>
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}
        >
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Funded</p>
          <p className="text-sm font-bold" style={{ color: '#fcd34d' }}>{pct.toFixed(0)}%</p>
        </div>
      </div>

      {/* Progress */}
      <div className="progress-bar mb-4">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <button
        onClick={() => navigate(`/ideas/${idea.id}`)}
        className="btn-primary w-full justify-center"
      >
        <Target size={15} />
        View & Fund Idea
        <ChevronRight size={15} />
      </button>
    </div>
  );
}

export function Recommendations() {
  const { profile } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    (async () => {
      if (!profile) return;
      setLoading(true);
      try {
        const { ideas } = await ideasApi.getIdeas(50);
        const activeIdeas = (ideas || []).filter(i => i.status === 'active' || !i.status);
        const scored = activeIdeas.map(i => ({ ...i, matchScore: scoreIdea(i, profile) }));
        scored.sort((a, b) => b.matchScore - a.matchScore);
        setIdeas(scored);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [profile]);

  const filtered = filter === 'hot'
    ? ideas.filter(i => i.matchScore >= 80)
    : filter === 'good'
    ? ideas.filter(i => i.matchScore >= 60 && i.matchScore < 80)
    : ideas;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow"
          style={{ background: 'var(--gradient-brand)' }}
        >
          <Brain size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>
          AI Engine analyzing opportunities...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--gradient-brand)' }}
            >
              <Brain size={20} className="text-white" />
            </div>
            <h1 className="section-header text-4xl">AI Matchmaking</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)' }} className="ml-13">
            Personalized investment opportunities ranked by your match score
          </p>
        </div>

        {/* AI Active Banner */}
        <div
          className="hidden md:flex items-center gap-3 px-5 py-3 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            border: '1px solid rgba(124,58,237,0.3)',
          }}
        >
          <div className="relative">
            <Activity size={20} style={{ color: 'var(--accent-cyan)' }} />
            <span
              className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full"
              style={{ background: '#10b981', boxShadow: '0 0 6px #10b981' }}
            />
          </div>
          <div>
            <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>AI Engine Active</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{ideas.length} opportunities scanned</p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Opportunities', value: ideas.length, icon: BarChart2, color: 'from-purple-500 to-cyan-500' },
          { label: 'Hot Matches (80%+)', value: ideas.filter(i => i.matchScore >= 80).length, icon: Flame, color: 'from-amber-500 to-orange-500' },
          { label: 'Good Fits (60%+)', value: ideas.filter(i => i.matchScore >= 60).length, icon: Star, color: 'from-cyan-500 to-teal-500' },
        ].map(stat => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="stat-value text-2xl">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        {[
          { value: 'all', label: 'All Matches' },
          { value: 'hot', label: '🔥 Hot (80%+)' },
          { value: 'good', label: '⭐ Good Fits (60%+)' },
        ].map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`filter-tab ${filter === f.value ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Ideas Grid */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl p-16 text-center"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
        >
          <AlertCircle size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            No matches in this category
          </h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try viewing all opportunities
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((idea, i) => (
            <IdeaMatchCard key={idea.id} idea={idea} score={idea.matchScore} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
