import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ideasApi, investmentsApi } from '../lib/api';
import {
  DollarSign, Users, Eye, EyeOff, Lock, CheckCircle2, Circle,
  MessageSquare, StickyNote, Send, ChevronRight, TrendingUp,
  Layers, Zap, AlertCircle, Sparkles, FileText, BarChart2,
  Globe, Activity, Plus, X
} from 'lucide-react';

// ===========================
// Milestone Timeline
// ===========================
function MilestoneTimeline({ phases, fundingReceived }) {
  let cumulative = 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <Layers size={16} style={{ color: 'var(--accent-purple)' }} />
        <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Milestone Funding Timeline</h3>
        <span className="badge badge-purple">Phase Tracker</span>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-5 top-0 bottom-0 w-0.5"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        />

        <div className="space-y-4">
          {phases.map((phase, i) => {
            cumulative += Number(phase.amount || 0);
            const isCompleted = Number(fundingReceived) >= cumulative;
            const isActive = !isCompleted && Number(fundingReceived) >= (cumulative - Number(phase.amount || 0));
            const status = isCompleted ? 'completed' : isActive ? 'active' : 'locked';
            const phasePct = Math.min(100, Math.max(0,
              ((Number(fundingReceived) - (cumulative - Number(phase.amount || 0))) / Math.max(1, Number(phase.amount || 0))) * 100
            ));

            return (
              <div key={i} className="relative flex items-start gap-4 pl-2">
                {/* Node */}
                <div className={`milestone-node ${status}`}>
                  {isCompleted ? <CheckCircle2 size={16} className="text-white" /> :
                    isActive ? <Zap size={14} className="text-white" /> :
                    <Lock size={12} style={{ color: 'var(--text-muted)' }} />}
                </div>

                {/* Card */}
                <div
                  className="flex-1 rounded-xl p-4 transition-all duration-300"
                  style={{
                    background: isCompleted
                      ? 'rgba(16,185,129,0.08)'
                      : isActive
                      ? 'rgba(124,58,237,0.1)'
                      : 'rgba(255,255,255,0.03)',
                    border: isCompleted
                      ? '1px solid rgba(16,185,129,0.25)'
                      : isActive
                      ? '1px solid rgba(124,58,237,0.3)'
                      : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                        {phase.name || `Phase ${i + 1}`}
                      </p>
                      {isCompleted && <span className="badge badge-green text-xs">✓ Unlocked</span>}
                      {isActive && <span className="badge badge-purple text-xs animate-glow">In Progress</span>}
                      {!isCompleted && !isActive && <span className="badge text-xs" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.08)' }}>🔒 Locked</span>}
                    </div>
                    <span className="text-sm font-bold" style={{ color: isCompleted ? '#6ee7b7' : isActive ? '#a78bfa' : 'var(--text-muted)' }}>
                      ${Number(phase.amount || 0).toLocaleString()}
                    </span>
                  </div>

                  {phase.description && (
                    <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
                      {phase.description}
                    </p>
                  )}

                  {isActive && (
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${phasePct}%` }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ===========================
// Pitch Deck Section + Feedback
// ===========================
const PITCH_SECTIONS = [
  { id: 'summary', icon: FileText, label: 'Executive Summary', color: 'from-purple-500 to-indigo-500' },
  { id: 'market', icon: Globe, label: 'Market Analysis', color: 'from-cyan-500 to-blue-500' },
  { id: 'financials', icon: BarChart2, label: 'Financials', color: 'from-green-500 to-teal-500' },
  { id: 'traction', icon: Activity, label: 'Traction', color: 'from-amber-500 to-orange-500' },
  { id: 'team', icon: Users, label: 'Team', color: 'from-pink-500 to-rose-500' },
];

function PitchDeckSection({ section, idea, canComment, isOwner }) {
  const [showInput, setShowInput] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const { profile } = useAuth();

  const addComment = () => {
    if (!comment.trim()) return;
    setComments([...comments, {
      id: Date.now(),
      text: comment,
      author: profile?.full_name || 'Investor',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
    setComment('');
    setShowInput(false);
  };

  const getContent = () => {
    switch (section.id) {
      case 'summary': return idea.description || 'No executive summary provided.';
      case 'market': return idea.market_size ? `Market Size: ${idea.market_size}` : 'Market analysis not provided.';
      case 'financials': return `Funding Goal: $${Number(idea.funding_goal || 0).toLocaleString()}\nRaised: $${Number(idea.funding_received || 0).toLocaleString()}`;
      case 'traction': return idea.traction || 'No traction data provided.';
      case 'team': return 'Team details visible after connection.';
      default: return '';
    }
  };

  return (
    <div
      className="rounded-xl overflow-hidden animate-slide-up"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Section Header */}
      <div
        className="flex items-center gap-3 px-5 py-3"
        style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center`}>
          <section.icon size={13} className="text-white" />
        </div>
        <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{section.label}</span>
        <span className="ml-auto text-xs" style={{ color: 'var(--text-muted)' }}>
          {comments.length} comment{comments.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Content */}
      <div className="px-5 py-4">
        <p className="text-sm whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
          {getContent()}
        </p>
      </div>

      {/* Comments */}
      {comments.length > 0 && (
        <div className="px-5 pb-3 space-y-2">
          {comments.map(c => (
            <div key={c.id} className="sticky-note">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold" style={{ color: '#fcd34d' }}>{c.author}</span>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.time}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>{c.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Comment Input */}
      {canComment && (
        <div className="px-5 pb-4">
          {showInput ? (
            <div className="flex gap-2 animate-slide-up">
              <input
                type="text"
                value={comment}
                onChange={e => setComment(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addComment()}
                placeholder="Leave a sticky-note comment..."
                className="input-field text-sm flex-1"
                autoFocus
              />
              <button onClick={addComment} className="btn-primary px-3 py-2">
                <Send size={14} />
              </button>
              <button
                onClick={() => setShowInput(false)}
                className="p-2.5 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowInput(true)}
              className="flex items-center gap-2 text-xs font-medium py-2 px-3 rounded-lg transition-all duration-200"
              style={{
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid rgba(245,158,11,0.2)',
                color: '#fcd34d',
              }}
            >
              <StickyNote size={12} />
              Add Feedback Note
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ===========================
// Main IdeaDetails Component
// ===========================
export function IdeaDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [idea, setIdea] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [investing, setInvesting] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview'); // overview | milestones | pitch

  useEffect(() => { loadIdea(); }, [id]);

  const loadIdea = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const { idea } = await ideasApi.getIdeaById(id);
      if (idea) setIdea(idea);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const canInvest = profile && (profile.role === 'investor' || profile.role === 'dealer');
  const isOwner = profile && idea && profile.id === idea.entrepreneur_id;
  const isBlindPitch = idea?.blind_pitch && !isOwner;
  const canComment = profile && (profile.role === 'investor' || profile.role === 'dealer') && !isOwner;

  const handleInvest = async (e) => {
    e.preventDefault();
    setError('');
    if (!profile || !idea) return;
    const value = Number(amount);
    if (!value || value <= 0) { setError('Enter a valid amount'); return; }
    setInvesting(true);
    try {
      await investmentsApi.createInvestment({ idea_id: idea.id, investor_id: profile.id, amount: value });
      await ideasApi.updateIdea(idea.id, { funding_received: (Number(idea.funding_received) || 0) + value });
      await loadIdea();
      setAmount('');
    } catch (err) { setError(err.message || 'Failed to invest'); }
    finally { setInvesting(false); }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'var(--gradient-brand)' }}>
          <Sparkles size={24} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading idea details...</p>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="rounded-2xl p-12 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <AlertCircle size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
        <p style={{ color: 'var(--text-secondary)' }}>Idea not found.</p>
        <button onClick={() => navigate(-1)} className="btn-secondary mt-4">← Go back</button>
      </div>
    );
  }

  const progress = Math.min(100, (Number(idea.funding_received) / Number(idea.funding_goal)) * 100);
  const phases = idea.phases || [];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    ...(phases.length > 0 ? [{ id: 'milestones', label: 'Milestones', icon: Layers }] : []),
    { id: 'pitch', label: 'Pitch Deck', icon: FileText },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">

      {/* ===== BLIND PITCH NOTICE ===== */}
      {isBlindPitch && (
        <div
          className="rounded-2xl p-4 flex items-center gap-3 animate-bounce-in"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            border: '1px solid rgba(124,58,237,0.3)',
          }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
            <EyeOff size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: '#a78bfa' }}>🔒 Blind Pitch Mode Active</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Founder identity, company name, and location are hidden. You see only raw metrics and traction data.
            </p>
          </div>
        </div>
      )}

      {/* ===== HERO CARD ===== */}
      <div className="card-glow p-6">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap mb-3">
              {idea.industry && <span className="badge badge-purple">{idea.industry}</span>}
              {idea.stage && <span className="badge badge-cyan">{idea.stage}</span>}
              {isBlindPitch && (
                <span className="badge flex items-center gap-1" style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', color: '#a78bfa' }}>
                  <Lock size={10} /> Blind Pitch
                </span>
              )}
            </div>

            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
              {isBlindPitch ? '████████ [Redacted]' : idea.title}
            </h1>

            {!isBlindPitch && idea.description && (
              <p className="text-sm leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                {idea.description}
              </p>
            )}

            {isBlindPitch && (
              <div className="space-y-2 mt-3">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Market Size:</span>{' '}
                  {idea.market_size || 'Not specified'}
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Traction:</span>{' '}
                  {idea.traction || 'Not specified'}
                </p>
              </div>
            )}
          </div>

          {/* Funding Stats */}
          <div className="min-w-[200px]">
            <div className="text-right mb-3">
              <div className="text-3xl font-black gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
                {progress.toFixed(0)}%
              </div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>funded</div>
            </div>
            <div className="progress-bar mb-3">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center justify-end gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <DollarSign size={14} style={{ color: '#6ee7b7' }} />
              <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                ${Number(idea.funding_received || 0).toLocaleString()}
              </span>
              <span>/ ${Number(idea.funding_goal || 0).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-3 justify-end mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-1"><Eye size={12} /> {idea.views || 0} views</span>
              <span className="flex items-center gap-1"><Users size={12} /> {idea.supporters || 0} supporters</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== TABS ===== */}
      <div className="flex gap-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`filter-tab flex items-center gap-2 ${activeTab === tab.id ? 'active' : ''}`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ===== TAB CONTENT ===== */}

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {/* Metrics */}
          <div className="card p-6 space-y-4">
            <h3 className="font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <TrendingUp size={16} style={{ color: 'var(--accent-cyan)' }} />
              Key Metrics
            </h3>
            {[
              { label: 'Funding Goal', value: `$${Number(idea.funding_goal || 0).toLocaleString()}`, color: '#6ee7b7' },
              { label: 'Raised', value: `$${Number(idea.funding_received || 0).toLocaleString()}`, color: '#67e8f9' },
              { label: 'Market Size', value: idea.market_size || '—', color: '#fcd34d' },
              { label: 'Traction', value: idea.traction || '—', color: '#f9a8d4' },
              { label: 'Stage', value: idea.stage || '—', color: '#a78bfa' },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{m.label}</span>
                <span className="text-sm font-bold" style={{ color: m.color }}>{m.value}</span>
              </div>
            ))}
          </div>

          {/* Fund Panel */}
          {canInvest && !isOwner && (
            <div className="card p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Zap size={16} style={{ color: 'var(--accent-amber)' }} />
                Fund This Idea
              </h3>
              <form onSubmit={handleInvest} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Amount (USD)
                  </label>
                  <div className="relative">
                    <DollarSign size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--accent-green)' }} />
                    <input
                      type="number"
                      min={1}
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      className="input-field pl-10"
                      placeholder="10000"
                      required
                    />
                  </div>
                </div>

                {/* Quick amounts */}
                <div className="flex gap-2 flex-wrap">
                  {[5000, 25000, 100000].map(q => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setAmount(q)}
                      className="text-xs px-3 py-1.5 rounded-lg transition-all duration-200"
                      style={{
                        background: 'rgba(124,58,237,0.1)',
                        border: '1px solid rgba(124,58,237,0.25)',
                        color: '#a78bfa',
                      }}
                    >
                      ${(q / 1000).toFixed(0)}K
                    </button>
                  ))}
                </div>

                {error && (
                  <div className="rounded-xl p-3 text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={investing}
                  className="btn-primary w-full justify-center"
                >
                  {investing ? (
                    <><span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />Processing...</>
                  ) : (
                    <><Zap size={15} />Commit Funding</>
                  )}
                </button>
              </form>
            </div>
          )}

          {isOwner && (
            <div
              className="rounded-2xl p-6 flex flex-col items-center justify-center text-center"
              style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)' }}
            >
              <Sparkles size={32} className="mb-3" style={{ color: '#a78bfa' }} />
              <p className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>You own this idea</p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Investors and dealers can fund from this page. Share your idea link to attract funding!
              </p>
            </div>
          )}
        </div>
      )}

      {/* MILESTONES TAB */}
      {activeTab === 'milestones' && phases.length > 0 && (
        <div
          className="card p-6 animate-fade-in"
          style={{ animationDelay: '0.1s' }}
        >
          <MilestoneTimeline phases={phases} fundingReceived={idea.funding_received || 0} />
        </div>
      )}

      {/* PITCH DECK TAB */}
      {activeTab === 'pitch' && (
        <div className="space-y-4 animate-fade-in">
          <div
            className="rounded-2xl p-4 flex items-center gap-3"
            style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
          >
            <StickyNote size={16} style={{ color: '#fcd34d' }} />
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {canComment
                ? 'Click "Add Feedback Note" on any section to leave sticky-note comments for the founder.'
                : isOwner
                ? 'This is how investors see your pitch. Investor feedback notes will appear here.'
                : 'Sign in as an investor to leave feedback.'}
            </p>
          </div>

          <div className="space-y-3">
            {PITCH_SECTIONS.map(section => (
              <PitchDeckSection
                key={section.id}
                section={section}
                idea={idea}
                canComment={canComment}
                isOwner={isOwner}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
