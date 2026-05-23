import { useNavigate } from 'react-router-dom';
import { Zap, CheckCircle, ArrowRight, Sparkles, TrendingUp, Users, Lightbulb, Brain, Shield } from 'lucide-react';

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Lightbulb,
      color: 'from-violet-500 to-purple-600',
      title: 'For Entrepreneurs',
      description: 'Showcase your ideas, upload pitch decks, and connect with investors worldwide.',
    },
    {
      icon: TrendingUp,
      color: 'from-cyan-500 to-blue-600',
      title: 'For Investors',
      description: 'Discover promising startups, review pitches, and build your investment portfolio.',
    },
    {
      icon: Users,
      color: 'from-pink-500 to-rose-600',
      title: 'For Dealers',
      description: 'Connect with startups, offer materials and services, and grow your business network.',
    },
    {
      icon: Brain,
      color: 'from-amber-500 to-orange-600',
      title: 'AI Matching',
      description: 'Smart AI algorithms connect you with the right partners based on your preferences.',
    },
    {
      icon: Shield,
      color: 'from-green-500 to-teal-600',
      title: 'Verified Users',
      description: 'Trust verified profiles with credibility scores and authentic reviews.',
    },
    {
      icon: Sparkles,
      color: 'from-purple-500 to-indigo-600',
      title: 'Global Reach',
      description: 'Access a worldwide network of entrepreneurs, investors, and dealers in one platform.',
    },
  ];

  const benefits = [
    'Post unlimited ideas and projects',
    'AI-powered matchmaking engine',
    'Real-time messaging',
    'Community feed and networking',
    'Events and webinars',
    'Analytics and insights',
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* NAV */}
      <nav
        className="sticky top-0 z-50 px-6 py-4"
        style={{
          background: 'rgba(7,11,20,0.90)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
            >
              <Zap size={20} className="text-white" />
            </div>
            <span
              className="text-2xl font-black text-white"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            >
              Projexi
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/signin')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                color: '#cbd5e1',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.10)',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 4px 15px rgba(124,58,237,0.35)' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 25px rgba(124,58,237,0.5)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 15px rgba(124,58,237,0.35)'}
            >
              Get Started →
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-28 text-center">
        {/* AI Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-8"
          style={{
            background: 'rgba(124,58,237,0.15)',
            border: '1px solid rgba(124,58,237,0.40)',
            color: '#c4b5fd',
          }}
        >
          <Sparkles size={12} />
          Powered by AI Matchmaking
        </div>

        <h1
          className="text-6xl md:text-7xl font-black mb-6 leading-tight text-white"
          style={{ fontFamily: 'Syne, Inter, sans-serif' }}
        >
          Connect{' '}
          <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Ideas
          </span>
          {' '}with<br />
          <span style={{
            background: 'linear-gradient(135deg, #06b6d4, #10b981)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Capital
          </span>
          {' '}&{' '}
          <span style={{
            background: 'linear-gradient(135deg, #ec4899, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Resources
          </span>
        </h1>

        <p className="text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
          Projexi is the global platform where entrepreneurs showcase ideas, investors discover opportunities,
          and dealers provide materials. Turn your vision into reality.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={() => navigate('/signup')}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 8px 30px rgba(124,58,237,0.4)' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(124,58,237,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.4)'; }}
          >
            <Zap size={20} />
            Join Projexi Today
          </button>
          <button
            onClick={() => navigate('/signin')}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#e2e8f0' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#e2e8f0'; }}
          >
            Sign In <ArrowRight size={18} />
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: '10K+', label: 'Entrepreneurs' },
            { value: '$50M+', label: 'Funding Raised' },
            { value: '500+', label: 'Investors' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{s.value}</p>
              <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
            Built for Every Player
          </h2>
          <p className="text-lg" style={{ color: '#94a3b8' }}>One platform, three roles, infinite possibilities</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5`}>
                <f.icon size={22} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className="py-24"
        style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
          borderTop: '1px solid rgba(124,58,237,0.20)',
          borderBottom: '1px solid rgba(124,58,237,0.20)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-4xl font-black text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
                Everything You Need to Succeed
              </h3>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: '#94a3b8' }}>
                Projexi provides comprehensive tools and features to help you achieve your business goals.
              </p>
              <ul className="space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle size={20} style={{ color: '#10b981', flexShrink: 0 }} />
                    <span className="text-base font-medium text-white">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <h4 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h4>
              <p className="mb-6 leading-relaxed" style={{ color: '#94a3b8' }}>
                Join thousands of entrepreneurs, investors, and dealers already using Projexi to grow their business.
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="w-full py-4 rounded-xl text-base font-bold text-white transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 4px 20px rgba(124,58,237,0.35)' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.5)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.35)'}
              >
                Create Your Free Account →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>How It Works</h3>
          <p className="text-lg" style={{ color: '#94a3b8' }}>Get started in minutes and unlock a world of opportunities</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { num: '1', title: 'Create Your Profile', desc: 'Sign up and choose your role: Entrepreneur, Investor, or Dealer. Complete your profile to get started.' },
            { num: '2', title: 'Connect with Others', desc: 'Use AI matching to find the right partners. Message and collaborate in real-time.' },
            { num: '3', title: 'Grow Your Business', desc: 'Secure funding, source materials, and build partnerships that drive your success.' },
          ].map(step => (
            <div key={step.num} className="text-center">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white mx-auto mb-6"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 8px 30px rgba(124,58,237,0.35)', fontFamily: 'Syne, sans-serif' }}
              >
                {step.num}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
              <p className="leading-relaxed" style={{ color: '#94a3b8' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-12 text-center"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(7,11,20,0.8)' }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-2xl font-black text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Projexi</span>
        </div>
        <p className="mb-2" style={{ color: '#64748b' }}>Connecting Entrepreneurs, Investors, and Dealers Worldwide</p>
        <p className="text-sm" style={{ color: '#475569' }}>© 2025 Projexi · Powered by AI</p>
      </footer>
    </div>
  );
}
