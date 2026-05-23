import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Zap, Briefcase, TrendingUp, Package, User, Mail, Lock, ArrowRight } from 'lucide-react';

export function SignUp() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'entrepreneur',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await signUp(formData.email, formData.password, formData.fullName, formData.role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    {
      value: 'entrepreneur',
      icon: Briefcase,
      label: 'Entrepreneur',
      description: 'I have ideas and need funding',
      color: 'from-violet-500 to-purple-600',
    },
    {
      value: 'investor',
      icon: TrendingUp,
      label: 'Investor',
      description: 'I want to invest in startups',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      value: 'dealer',
      icon: Package,
      label: 'Dealer',
      description: 'I supply materials and services',
      color: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="w-full max-w-2xl relative z-10 animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 8px 30px rgba(124,58,237,0.4)' }}
            >
              <Zap size={22} className="text-white" />
            </div>
            <span className="text-3xl font-black text-white" style={{ fontFamily: 'Syne, Inter, sans-serif' }}>Projexi</span>
          </div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Create Your Account</h2>
          <p className="mt-2" style={{ color: '#94a3b8' }}>Join the global entrepreneurship network</p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-8"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-white">
                Select Your Role
              </label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map(role => {
                  const isSelected = formData.role === role.value;
                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, role: role.value })}
                      className="p-4 rounded-xl text-center transition-all duration-200"
                      style={{
                        background: isSelected
                          ? 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.15))'
                          : 'rgba(255,255,255,0.04)',
                        border: isSelected
                          ? '2px solid rgba(124,58,237,0.60)'
                          : '2px solid rgba(255,255,255,0.08)',
                        boxShadow: isSelected ? '0 4px 20px rgba(124,58,237,0.20)' : 'none',
                      }}
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mx-auto mb-2`}>
                        <role.icon size={18} className="text-white" />
                      </div>
                      <p className="text-sm font-bold text-white">{role.label}</p>
                      <p className="text-xs mt-1" style={{ color: '#94a3b8' }}>{role.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">Full Name</label>
              <div className="relative">
                <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
                <input
                  id="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  className="input-field pl-10"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="input-field pl-10"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-white">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
                  <input
                    id="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                    className="input-field pl-10"
                    placeholder="Min. 6 characters"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-white">Confirm Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
                  <input
                    id="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="input-field pl-10"
                    placeholder="Re-enter password"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div
                className="rounded-xl p-4"
                style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.30)', color: '#fca5a5' }}
              >
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <><span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> Creating Account...</>
              ) : (
                <>Create Account <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p style={{ color: '#94a3b8' }}>
              Already have an account?{' '}
              <button
                onClick={() => navigate('/signin')}
                className="font-semibold transition-colors duration-200"
                style={{ color: '#a78bfa' }}
                onMouseEnter={e => e.currentTarget.style.color = '#c4b5fd'}
                onMouseLeave={e => e.currentTarget.style.color = '#a78bfa'}
              >
                Sign In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
