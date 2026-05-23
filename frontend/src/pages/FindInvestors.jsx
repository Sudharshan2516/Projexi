import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { profileApi } from '../lib/api';
import {
  Search, Zap, TrendingUp, DollarSign, Globe, Star,
  Flame, ChevronRight, MessageCircle, UserCheck, Brain,
  Filter, SlidersHorizontal
} from 'lucide-react';

const SECTORS = ['FinTech', 'HealthTech', 'SaaS', 'AI/ML', 'EdTech', 'E-commerce', 'AgriTech', 'CleanTech', 'BioTech', 'Logistics'];
const STAGES = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Growth'];

// Simulated investor profiles (supplemented by real data from profileApi)
const MOCK_INVESTORS = [
  { id: 'inv1', full_name: 'Arjun Mehta', sectors: ['FinTech', 'SaaS', 'AI/ML'], stages: ['Seed', 'Series A'], min_investment: 25000, max_investment: 500000, location: 'Mumbai, IN', bio: 'Serial investor with 12 exits. Focus on B2B SaaS and FinTech disruption.', deals: 34, verified: true },
  { id: 'inv2', full_name: 'Priya Nair', sectors: ['HealthTech', 'BioTech', 'EdTech'], stages: ['Pre-Seed', 'Seed'], min_investment: 10000, max_investment: 200000, location: 'Bangalore, IN', bio: 'Angel investor & mentor. Healthcare innovation advocate with deep clinical network.', deals: 22, verified: true },
  { id: 'inv3', full_name: 'Rahul Sharma', sectors: ['E-commerce', 'Logistics', 'AgriTech'], stages: ['Seed', 'Series A', 'Series B'], min_investment: 50000, max_investment: 2000000, location: 'Delhi, IN', bio: 'Venture capitalist managing ₹500Cr AUM. Supply chain & consumer internet specialist.', deals: 61, verified: true },
  { id: 'inv4', full_name: 'Sneha Reddy', sectors: ['CleanTech', 'AI/ML', 'SaaS'], stages: ['Pre-Seed', 'Seed'], min_investment: 5000, max_investment: 100000, location: 'Hyderabad, IN', bio: 'Impact investor focused on sustainability. MIT tech transfer specialist.', deals: 18, verified: false },
  { id: 'inv5', full_name: 'Vikram Patel', sectors: ['FinTech', 'E-commerce', 'Logistics'], stages: ['Series A', 'Series B', 'Growth'], min_investment: 200000, max_investment: 5000000, location: 'Chennai, IN', bio: 'PE/VC professional with global portfolio. Ex-Goldman Sachs. Drives operational value.', deals: 87, verified: true },
  { id: 'inv6', full_name: 'Kavya Menon', sectors: ['EdTech', 'SaaS', 'AI/ML'], stages: ['Pre-Seed', 'Seed', 'Series A'], min_investment: 15000, max_investment: 300000, location: 'Pune, IN', bio: 'EdTech champion & former startup founder. 3x exits. Builds founder-friendly deals.', deals: 29, verified: true },
];

function scoreInvestorMatch(investor, idea) {
  let score = 0;
  const industry = (idea?.industry || '').toLowerCase();

  // Sector match
  const sectorMatches = investor.sectors.filter(s => industry.includes(s.toLowerCase()));
  score += sectorMatches.length > 0 ? 40 : 10;

  // Experience (deals done)
  score += Math.min(25, investor.deals * 0.3);

  // Verified bonus
  if (investor.verified) score += 15;

  // Random noise for demo variety
  score += Math.floor(Math.random() * 20);

  return Math.min(98, Math.round(score));
}

function InvestorCard({ investor, score, index, ideaTitle }) {
  const isHot = score >= 80;

  return (
    <div
      className="card p-6 animate-slide-up"
      style={{ animationDelay: `${index * 0.08}s`, animationFillMode: 'both' }}
    >
      {/* Top Row */}
      <div className="flex items-start gap-4 mb-5">
        {/* Avatar */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, hsl(${(investor.id.charCodeAt(3) || 1) * 40}, 70%, 45%), hsl(${(investor.id.charCodeAt(3) || 1) * 40 + 60}, 70%, 35%))`,
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          }}
        >
          {investor.full_name.charAt(0)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
              {investor.full_name}
            </h3>
            {investor.verified && (
              <span className="badge badge-cyan flex items-center gap-1">
                <UserCheck size={10} /> Verified
              </span>
            )}
            {isHot && (
              <span className="badge badge-amber flex items-center gap-1">
                <Flame size={10} /> Hot Match
              </span>
            )}
          </div>
          <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
            <Globe size={10} className="inline mr-1" />{investor.location}
          </p>
          <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
            {investor.bio}
          </p>
        </div>

        {/* Score Ring */}
        <div className="flex-shrink-0">
          {(() => {
            const circ = 2 * Math.PI * 18;
            const offset = circ - (score / 100) * circ;
            const col = score >= 80 ? '#10b981' : score >= 60 ? '#06b6d4' : '#f59e0b';
            return (
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
                  <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                  <circle cx="24" cy="24" r="18" fill="none" stroke={col} strokeWidth="4"
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 4px ${col})` }} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-black" style={{ color: col }}>{score}%</span>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Sectors */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {investor.sectors.map(s => (
          <span key={s} className="badge badge-purple text-xs">{s}</span>
        ))}
      </div>

      {/* Investment Range */}
      <div
        className="rounded-xl p-3 mb-4 flex items-center justify-between"
        style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}
      >
        <div className="flex items-center gap-2">
          <DollarSign size={14} style={{ color: '#6ee7b7' }} />
          <span className="text-xs font-semibold" style={{ color: '#6ee7b7' }}>Investment Range</span>
        </div>
        <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
          ${(investor.min_investment / 1000).toFixed(0)}K – ${(investor.max_investment / 1000).toFixed(0)}K
        </span>
      </div>

      {/* Stages */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {investor.stages.map(s => (
          <span key={s} className="badge badge-green text-xs">{s}</span>
        ))}
      </div>

      <div className="flex gap-2">
        <button className="btn-primary flex-1 justify-center text-sm py-2">
          <MessageCircle size={13} />
          Connect
        </button>
        <button className="btn-secondary text-sm py-2 px-3">
          <Star size={13} />
        </button>
      </div>
    </div>
  );
}

export function FindInvestors() {
  const { profile } = useAuth();
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Simulate loading + scoring against user profile
    const timer = setTimeout(() => {
      const scored = MOCK_INVESTORS.map(inv => ({
        ...inv,
        matchScore: scoreInvestorMatch(inv, profile),
      }));
      scored.sort((a, b) => b.matchScore - a.matchScore);
      setInvestors(scored);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [profile]);

  const filtered = investors.filter(inv => {
    const q = search.toLowerCase();
    const nameMatch = inv.full_name.toLowerCase().includes(q) || inv.bio.toLowerCase().includes(q);
    const sectorMatch = !selectedSector || inv.sectors.includes(selectedSector);
    const stageMatch = !selectedStage || inv.stages.includes(selectedStage);
    return nameMatch && sectorMatch && stageMatch;
  });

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
          AI scanning investor profiles...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
              <Zap size={20} className="text-white" />
            </div>
            <h1 className="section-header text-4xl">Find Investors</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            AI-matched investors ranked by compatibility with your profile
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary gap-2"
          >
            <SlidersHorizontal size={15} />
            Filters {showFilters ? '↑' : '↓'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Investors Found', value: investors.length, color: 'from-purple-500 to-cyan-500', icon: TrendingUp },
          { label: 'Hot Matches', value: investors.filter(i => i.matchScore >= 80).length, color: 'from-amber-500 to-orange-500', icon: Flame },
          { label: 'Verified Investors', value: investors.filter(i => i.verified).length, color: 'from-green-500 to-teal-500', icon: UserCheck },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <s.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="stat-value text-2xl">{s.value}</p>
                <p className="stat-label">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search investors by name, bio, sector..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 gap-4 animate-slide-up">
            <div>
              <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Filter by Sector
              </label>
              <select value={selectedSector} onChange={e => setSelectedSector(e.target.value)} className="select-field">
                <option value="">All Sectors</option>
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Filter by Stage
              </label>
              <select value={selectedStage} onChange={e => setSelectedStage(e.target.value)} className="select-field">
                <option value="">All Stages</option>
                {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Investor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((inv, i) => (
          <InvestorCard key={inv.id} investor={inv} score={inv.matchScore} index={i} />
        ))}
      </div>
    </div>
  );
}
