import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  GitBranch, Zap, Search, ChevronRight, Star, MessageCircle,
  CheckCircle2, BarChart2, Sparkles, Brain, Target, Users,
  Code, TrendingUp, DollarSign, Scale, Megaphone, Package
} from 'lucide-react';

// Skill definitions
const SKILLS = [
  { id: 'tech', label: 'Technology / Engineering', icon: Code, color: 'from-blue-500 to-cyan-500' },
  { id: 'marketing', label: 'Marketing & Growth', icon: Megaphone, color: 'from-pink-500 to-rose-500' },
  { id: 'finance', label: 'Finance & Accounting', icon: DollarSign, color: 'from-green-500 to-teal-500' },
  { id: 'legal', label: 'Legal & Compliance', icon: Scale, color: 'from-purple-500 to-indigo-500' },
  { id: 'sales', label: 'Sales & Business Dev', icon: TrendingUp, color: 'from-amber-500 to-orange-500' },
  { id: 'operations', label: 'Operations & Logistics', icon: Package, color: 'from-cyan-500 to-blue-500' },
  { id: 'design', label: 'Design & UX', icon: Sparkles, color: 'from-violet-500 to-purple-500' },
  { id: 'strategy', label: 'Strategy & Management', icon: Target, color: 'from-red-500 to-orange-500' },
];

// Mock dealer/partner profiles
const MOCK_PROFILES = [
  {
    id: 'p1', name: 'Arjun Kapoor', role: 'dealer', type: 'Co-Founder Candidate',
    skills: ['tech', 'strategy', 'operations'],
    bio: 'Full-stack engineer with 8 years experience. Built 3 products from 0-1. Loves scaling tech startups.',
    industry: 'SaaS / FinTech', location: 'Bangalore', deals: 12, verified: true,
    availability: 'Full-time',
  },
  {
    id: 'p2', name: 'Meena Sharma', role: 'dealer', type: 'Business Partner',
    skills: ['marketing', 'sales', 'strategy'],
    bio: 'Growth hacker & ex-CMO. Scaled 2 startups to ₹50Cr revenue. Specializes in digital marketing and D2C.',
    industry: 'D2C / Consumer', location: 'Mumbai', deals: 24, verified: true,
    availability: 'Part-time',
  },
  {
    id: 'p3', name: 'Ravi Krishnan', role: 'dealer', type: 'Dealer Partner',
    skills: ['finance', 'legal', 'strategy'],
    bio: 'CA + LLB dual qualified. CFO-level experience across 15 startups. Expert in fundraising docs and compliance.',
    industry: 'Finance / Legal', location: 'Chennai', deals: 38, verified: true,
    availability: 'Consulting',
  },
  {
    id: 'p4', name: 'Sanya Bose', role: 'dealer', type: 'Co-Founder Candidate',
    skills: ['design', 'marketing', 'sales'],
    bio: 'Product designer turned entrepreneur. Led UX for a Series B startup. Passionate about consumer apps.',
    industry: 'Consumer Tech', location: 'Delhi', deals: 7, verified: false,
    availability: 'Full-time',
  },
  {
    id: 'p5', name: 'Harsh Malhotra', role: 'dealer', type: 'Operations Partner',
    skills: ['operations', 'sales', 'finance'],
    bio: 'Supply chain expert with Amazon & Flipkart background. Helps startups build lean ops from day 1.',
    industry: 'Logistics / E-commerce', location: 'Pune', deals: 19, verified: true,
    availability: 'Part-time',
  },
  {
    id: 'p6', name: 'Divya Pillai', role: 'dealer', type: 'Tech Partner',
    skills: ['tech', 'design', 'strategy'],
    bio: 'Ex-Google engineer. Specializes in ML/AI product development. Turned down a FAANG role to co-found startups.',
    industry: 'AI / ML', location: 'Hyderabad', deals: 5, verified: true,
    availability: 'Full-time',
  },
];

function scoreMatch(profile, selectedGaps) {
  if (selectedGaps.length === 0) return 0;
  const matches = profile.skills.filter(s => selectedGaps.includes(s));
  return Math.round((matches.length / selectedGaps.length) * 100);
}

function PartnerCard({ partner, score, gapSkills, index }) {
  const matchedSkills = partner.skills.filter(s => gapSkills.includes(s));
  const unmatched = partner.skills.filter(s => !gapSkills.includes(s));
  const isTopMatch = score >= 80;
  const isGoodMatch = score >= 50 && score < 80;

  const circ = 2 * Math.PI * 22;
  const offset = circ - (score / 100) * circ;
  const col = isTopMatch ? '#10b981' : isGoodMatch ? '#06b6d4' : '#f59e0b';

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
            background: `linear-gradient(135deg, hsl(${index * 50}, 65%, 40%), hsl(${index * 50 + 70}, 65%, 35%))`,
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          }}
        >
          {partner.name.charAt(0)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
              {partner.name}
            </h3>
            {partner.verified && <span className="badge badge-cyan text-xs">✓ Verified</span>}
            {isTopMatch && <span className="badge badge-green text-xs flex items-center gap-1"><Star size={9} /> Top Match</span>}
          </div>
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
            {partner.type} · {partner.location} · {partner.availability}
          </p>
          <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{partner.bio}</p>
        </div>

        {/* Score Ring */}
        <div className="relative w-14 h-14 flex-shrink-0">
          <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
            <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
            <circle cx="28" cy="28" r="22" fill="none" stroke={col} strokeWidth="5"
              strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 5px ${col})`, transition: 'stroke-dashoffset 1s ease-out' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-black leading-none" style={{ color: col }}>{score}%</span>
            <span className="text-xs leading-none" style={{ color: 'var(--text-muted)', fontSize: '8px' }}>fit</span>
          </div>
        </div>
      </div>

      {/* Industry badge */}
      <div className="mb-4">
        <span className="badge badge-purple text-xs">{partner.industry}</span>
      </div>

      {/* Matched Skills */}
      {matchedSkills.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: '#6ee7b7' }}>
            <CheckCircle2 size={11} /> Fills Your Gaps:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {matchedSkills.map(s => {
              const skill = SKILLS.find(sk => sk.id === s);
              return (
                <span key={s} className="badge badge-green text-xs flex items-center gap-1">
                  {skill?.label || s}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Other skills */}
      {unmatched.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Also brings:</p>
          <div className="flex flex-wrap gap-1.5">
            {unmatched.map(s => {
              const skill = SKILLS.find(sk => sk.id === s);
              return (
                <span key={s} className="badge badge-purple text-xs">{skill?.label || s}</span>
              );
            })}
          </div>
        </div>
      )}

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

export function SkillMatcher() {
  const { profile } = useAuth();
  const [selectedGaps, setSelectedGaps] = useState([]);
  const [myStrengths, setMyStrengths] = useState([]);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (list, setList, skillId) => {
    setList(prev =>
      prev.includes(skillId) ? prev.filter(s => s !== skillId) : [...prev, skillId]
    );
  };

  const runMatcher = () => {
    if (selectedGaps.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      const scored = MOCK_PROFILES.map(p => ({
        ...p,
        matchScore: scoreMatch(p, selectedGaps),
      }));
      scored.sort((a, b) => b.matchScore - a.matchScore);
      setResults(scored.filter(p => p.matchScore > 0));
      setSearched(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #ec4899, #f43f5e)' }}>
            <GitBranch size={20} className="text-white" />
          </div>
          <h1 className="section-header text-4xl">Skill Matcher</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          Tell us your skill gaps — we'll find co-founders and partners who fill them perfectly
        </p>
      </div>

      {/* AI Banner */}
      <div
        className="rounded-2xl p-5 flex items-center gap-4"
        style={{
          background: 'linear-gradient(135deg, rgba(236,72,153,0.1), rgba(124,58,237,0.08))',
          border: '1px solid rgba(236,72,153,0.25)',
        }}
      >
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #ec4899, #7c3aed)' }}>
          <Brain size={22} className="text-white" />
        </div>
        <div>
          <p className="font-bold" style={{ color: 'var(--text-primary)' }}>AI Skill Gap Analysis</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Select your strengths + skill gaps below. The AI will scan dealer and partner profiles to suggest perfect matches.
          </p>
        </div>
      </div>

      {/* Step 1: My Strengths */}
      <div
        className="rounded-2xl p-6"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <h3 className="font-bold mb-1 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
          <CheckCircle2 size={16} style={{ color: '#6ee7b7' }} />
          Step 1: My Strengths
        </h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
          What skills do you already have? (select all that apply)
        </p>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map(skill => (
            <button
              key={skill.id}
              onClick={() => toggleSkill(myStrengths, setMyStrengths, skill.id)}
              className={`skill-badge ${myStrengths.includes(skill.id) ? 'selected' : ''}`}
            >
              <div className={`w-4 h-4 rounded-md bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                <skill.icon size={10} className="text-white" />
              </div>
              {skill.label}
              {myStrengths.includes(skill.id) && <CheckCircle2 size={11} style={{ color: '#6ee7b7' }} />}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Skill Gaps */}
      <div
        className="rounded-2xl p-6"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <h3 className="font-bold mb-1 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
          <Target size={16} style={{ color: '#a78bfa' }} />
          Step 2: My Skill Gaps
        </h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
          What skills are you missing? We'll find partners who have exactly these.
        </p>
        <div className="flex flex-wrap gap-2">
          {SKILLS.filter(s => !myStrengths.includes(s.id)).map(skill => (
            <button
              key={skill.id}
              onClick={() => toggleSkill(selectedGaps, setSelectedGaps, skill.id)}
              className={`skill-badge ${selectedGaps.includes(skill.id) ? 'selected' : ''}`}
            >
              <div className={`w-4 h-4 rounded-md bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                <skill.icon size={10} className="text-white" />
              </div>
              {skill.label}
              {selectedGaps.includes(skill.id) && <CheckCircle2 size={11} style={{ color: '#a78bfa' }} />}
            </button>
          ))}
          {SKILLS.filter(s => !myStrengths.includes(s.id)).length === 0 && (
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Remove some strengths to see skill gaps here
            </p>
          )}
        </div>
      </div>

      {/* Find Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={runMatcher}
          disabled={selectedGaps.length === 0 || loading}
          className="btn-primary px-8 py-3 text-base"
        >
          {loading ? (
            <><span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block" /> Scanning profiles...</>
          ) : (
            <><Zap size={17} /> Find My Matches ({selectedGaps.length} gaps)</>
          )}
        </button>
        {selectedGaps.length > 0 && (
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Looking for:
            {selectedGaps.slice(0, 3).map(g => (
              <span key={g} className="badge badge-purple text-xs">
                {SKILLS.find(s => s.id === g)?.label}
              </span>
            ))}
            {selectedGaps.length > 3 && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>+{selectedGaps.length - 3} more</span>}
          </div>
        )}
      </div>

      {/* Results */}
      {searched && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
              {results.length} Match{results.length !== 1 ? 'es' : ''} Found
            </h2>
            <div
              className="text-xs px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#6ee7b7' }}
            >
              Ranked by skill overlap
            </div>
          </div>

          {results.length === 0 ? (
            <div className="card p-12 text-center">
              <Users size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No exact matches found. Try selecting different gaps.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((p, i) => (
                <PartnerCard key={p.id} partner={p} score={p.matchScore} gapSkills={selectedGaps} index={i} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
