import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ideasApi } from '../lib/api';
import {
  Lightbulb, Plus, Trash2, EyeOff, Eye, ChevronRight,
  DollarSign, Layers, Lock, Target, Sparkles, Info
} from 'lucide-react';

const INDUSTRIES = [
  'FinTech', 'HealthTech', 'SaaS', 'AI/ML', 'EdTech', 'E-commerce',
  'AgriTech', 'CleanTech', 'BioTech', 'Logistics', 'Gaming', 'Web3',
  'Real Estate', 'FoodTech', 'HR Tech', 'Other'
];

const STAGES = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Growth'];

function ToggleSwitch({ checked, onChange, label, description }) {
  return (
    <div
      className="flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200"
      style={{
        background: checked ? 'rgba(124,58,237,0.08)' : 'rgba(255,255,255,0.03)',
        border: `1px solid ${checked ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.08)'}`,
      }}
      onClick={() => onChange(!checked)}
    >
      <div className="pt-0.5">
        <div className="toggle-switch">
          <div className={`toggle-track ${checked ? 'on' : ''}`}>
            <div className={`toggle-thumb ${checked ? 'on' : ''}`} />
          </div>
        </div>
      </div>
      <div>
        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{label}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{description}</p>
      </div>
    </div>
  );
}

function PhaseInput({ phase, index, onChange, onRemove, canRemove }) {
  return (
    <div
      className="rounded-xl p-4 animate-slide-up"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(124,58,237,0.2)',
        animationDelay: `${index * 0.05}s`,
        animationFillMode: 'both',
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{ background: 'var(--gradient-brand)', color: 'white' }}
        >
          {index + 1}
        </div>
        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          Phase {index + 1}
        </span>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-auto p-1.5 rounded-lg transition-all duration-200"
            style={{ color: '#fca5a5', background: 'rgba(239,68,68,0.1)' }}
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
            Phase Name
          </label>
          <input
            type="text"
            value={phase.name}
            onChange={e => onChange({ ...phase, name: e.target.value })}
            placeholder="e.g., MVP Release"
            className="input-field text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
            Target Amount (USD)
          </label>
          <div className="relative">
            <DollarSign size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="number"
              value={phase.amount}
              onChange={e => onChange({ ...phase, amount: e.target.value })}
              placeholder="25000"
              className="input-field text-sm pl-8"
            />
          </div>
        </div>
      </div>
      <div className="mt-3">
        <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
          Description (optional)
        </label>
        <input
          type="text"
          value={phase.description}
          onChange={e => onChange({ ...phase, description: e.target.value })}
          placeholder="What will this phase achieve?"
          className="input-field text-sm"
        />
      </div>
    </div>
  );
}

export function PostIdea() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    industry: '',
    funding_goal: '',
    description: '',
    stage: '',
    market_size: '',
    traction: '',
  });
  const [blindPitch, setBlindPitch] = useState(false);
  const [phases, setPhases] = useState([
    { name: 'Phase 1: MVP', amount: '', description: '' },
    { name: 'Phase 2: Launch', amount: '', description: '' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // 1=basics, 2=funding, 3=settings

  const addPhase = () => {
    setPhases([...phases, { name: `Phase ${phases.length + 1}`, amount: '', description: '' }]);
  };

  const removePhase = (idx) => {
    setPhases(phases.filter((_, i) => i !== idx));
  };

  const updatePhase = (idx, updated) => {
    setPhases(phases.map((p, i) => i === idx ? updated : p));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!profile) return;
    if (!form.title || !form.industry || !form.funding_goal) {
      setError('Please fill all required fields');
      return;
    }
    setLoading(true);
    try {
      const phasesData = phases.filter(p => p.name && p.amount);
      const { idea } = await ideasApi.createIdea({
        title: form.title,
        industry: form.industry,
        funding_goal: Number(form.funding_goal),
        description: form.description,
        entrepreneur_id: profile.id,
        stage: form.stage,
        market_size: form.market_size,
        traction: form.traction,
        blind_pitch: blindPitch,
        phases: phasesData,
      });
      if (idea?.id) navigate(`/ideas/${idea.id}`);
    } catch (err) {
      setError(err.message || 'Failed to post idea');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, label: 'Basics' },
    { num: 2, label: 'Funding' },
    { num: 3, label: 'Settings' },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
            <Lightbulb size={20} className="text-white" />
          </div>
          <h1 className="section-header text-4xl">Post Your Idea</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          Create a compelling pitch to attract the right investors
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep(s.num)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={step === s.num ? {
                background: 'var(--gradient-brand)',
                color: 'white',
                boxShadow: '0 4px 15px rgba(124,58,237,0.3)',
              } : step > s.num ? {
                background: 'rgba(16,185,129,0.15)',
                border: '1px solid rgba(16,185,129,0.3)',
                color: '#6ee7b7',
              } : {
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-muted)',
              }}
            >
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
                style={{
                  background: step === s.num ? 'rgba(255,255,255,0.2)' : step > s.num ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.08)',
                }}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              {s.label}
            </button>
            {i < steps.length - 1 && (
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>

        {/* ===== STEP 1: BASICS ===== */}
        {step === 1 && (
          <div
            className="rounded-2xl p-6 space-y-5 animate-slide-up"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
          >
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Idea Title <span style={{ color: 'var(--accent-purple)' }}>*</span>
              </label>
              <input
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="input-field"
                placeholder="e.g., Smart Farming AI Platform"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Industry <span style={{ color: 'var(--accent-purple)' }}>*</span>
                </label>
                <select
                  value={form.industry}
                  onChange={e => setForm({ ...form, industry: e.target.value })}
                  className="select-field"
                  required
                >
                  <option value="">Select industry...</option>
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Funding Stage
                </label>
                <select
                  value={form.stage}
                  onChange={e => setForm({ ...form, stage: e.target.value })}
                  className="select-field"
                >
                  <option value="">Select stage...</option>
                  {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Description
              </label>
              <textarea
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="input-field"
                rows={5}
                placeholder="Describe your idea, the problem it solves, and your approach..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Market Size (USD)
                </label>
                <input
                  value={form.market_size}
                  onChange={e => setForm({ ...form, market_size: e.target.value })}
                  className="input-field"
                  placeholder="e.g., $2.5B TAM"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Traction / Metrics
                </label>
                <input
                  value={form.traction}
                  onChange={e => setForm({ ...form, traction: e.target.value })}
                  className="input-field"
                  placeholder="e.g., 500 beta users, 30% MoM"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn-primary"
            >
              Next: Funding Plan
              <ChevronRight size={15} />
            </button>
          </div>
        )}

        {/* ===== STEP 2: FUNDING PHASES ===== */}
        {step === 2 && (
          <div className="animate-slide-up space-y-6">
            <div
              className="rounded-2xl p-6"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            >
              {/* Total Goal */}
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Total Funding Goal (USD) <span style={{ color: 'var(--accent-purple)' }}>*</span>
                </label>
                <div className="relative">
                  <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--accent-green)' }} />
                  <input
                    type="number"
                    value={form.funding_goal}
                    onChange={e => setForm({ ...form, funding_goal: e.target.value })}
                    className="input-field pl-10 text-lg font-bold"
                    placeholder="100000"
                    required
                  />
                </div>
              </div>

              <hr className="divider my-5" />

              {/* Phases Section */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Layers size={16} style={{ color: 'var(--accent-purple)' }} />
                  <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                    Milestone Phases
                  </h3>
                  <span className="badge badge-purple">New</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-lg"
                  style={{
                    background: 'rgba(6,182,212,0.1)',
                    border: '1px solid rgba(6,182,212,0.2)',
                    color: '#67e8f9',
                  }}
                >
                  <Info size={11} />
                  Investors unlock funds per phase
                </div>
              </div>

              <div className="space-y-3">
                {phases.map((p, i) => (
                  <PhaseInput
                    key={i}
                    phase={p}
                    index={i}
                    onChange={u => updatePhase(i, u)}
                    onRemove={() => removePhase(i)}
                    canRemove={phases.length > 1}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={addPhase}
                className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: 'rgba(124,58,237,0.08)',
                  border: '1px dashed rgba(124,58,237,0.3)',
                  color: '#a78bfa',
                }}
              >
                <Plus size={15} />
                Add Another Phase
              </button>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary">← Back</button>
              <button type="button" onClick={() => setStep(3)} className="btn-primary">
                Next: Settings
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* ===== STEP 3: SETTINGS ===== */}
        {step === 3 && (
          <div className="animate-slide-up space-y-6">
            <div
              className="rounded-2xl p-6"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            >
              <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Sparkles size={16} style={{ color: 'var(--accent-purple)' }} />
                Pitch Settings
              </h3>

              <div className="space-y-3">
                <ToggleSwitch
                  checked={blindPitch}
                  onChange={setBlindPitch}
                  label="🔒 Enable Blind Pitch Mode"
                  description="Hide your name, company, and location. Investors see only raw metrics, market size, and traction — eliminating bias in fundraising."
                />

                {blindPitch && (
                  <div
                    className="rounded-xl p-4 animate-bounce-in"
                    style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)' }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <EyeOff size={16} style={{ color: '#a78bfa' }} />
                      <p className="text-sm font-bold" style={{ color: '#a78bfa' }}>Blind Pitch Active</p>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Hidden: your name, company name, location, profile photo<br />
                      Visible: industry, market size, funding goal, traction, description
                    </p>
                  </div>
                )}
              </div>
            </div>

            {error && (
              <div
                className="rounded-xl p-4 text-sm"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}
              >
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(2)} className="btn-secondary">← Back</button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 justify-center"
              >
                {loading ? (
                  <>
                    <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                    Posting...
                  </>
                ) : (
                  <>
                    <Lightbulb size={15} />
                    Post Idea
                  </>
                )}
              </button>
              <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
