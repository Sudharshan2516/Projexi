import { useAuth } from '../contexts/AuthContext';
import {
  Bell, MessageSquare, LogOut, User, Home, Briefcase, Users,
  TrendingUp, Calendar, Settings, Shield, Zap, Target, Sparkles,
  GitBranch, ChevronRight
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export function Layout({ children }) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [notifications] = useState(3);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getDashboardNavigation = () => {
    const baseNav = [
      { icon: Home, label: 'Dashboard', path: '/dashboard', color: 'from-purple-500 to-cyan-500' },
      { icon: MessageSquare, label: 'Messages', path: '/messages', color: 'from-blue-500 to-purple-500' },
      { icon: Users, label: 'Community', path: '/community', color: 'from-pink-500 to-purple-500' },
      { icon: Calendar, label: 'Events', path: '/events', color: 'from-amber-500 to-orange-500' },
      { icon: Settings, label: 'Settings', path: '/settings', color: 'from-slate-500 to-slate-400' },
    ];

    if (profile?.role === 'entrepreneur') {
      baseNav.splice(1, 0,
        { icon: Briefcase, label: 'My Ideas', path: '/my-ideas', color: 'from-violet-500 to-purple-500' },
        { icon: TrendingUp, label: 'Find Investors', path: '/find-investors', color: 'from-cyan-500 to-teal-500', badge: 'AI' },
        { icon: GitBranch, label: 'Skill Matcher', path: '/skill-match', color: 'from-pink-500 to-rose-500', badge: 'New' },
      );
    } else if (profile?.role === 'investor') {
      baseNav.splice(1, 0,
        { icon: Briefcase, label: 'Opportunities', path: '/opportunities', color: 'from-cyan-500 to-blue-500' },
        { icon: Target, label: 'AI Matches', path: '/recommendations', color: 'from-purple-500 to-pink-500', badge: 'AI' },
        { icon: TrendingUp, label: 'Portfolio', path: '/portfolio', color: 'from-green-500 to-teal-500' },
      );
    } else if (profile?.role === 'dealer') {
      baseNav.splice(1, 0,
        { icon: Briefcase, label: 'My Products', path: '/my-products', color: 'from-amber-500 to-yellow-500' },
        { icon: TrendingUp, label: 'Opportunities', path: '/opportunities', color: 'from-cyan-500 to-blue-500' },
        { icon: Users, label: 'Find Clients', path: '/find-clients', color: 'from-pink-500 to-rose-500' },
      );
    } else if (profile?.role === 'admin') {
      baseNav.unshift({ icon: Shield, label: 'Admin Panel', path: '/admin', color: 'from-red-500 to-orange-500' });
    }

    return baseNav;
  };

  if (!profile) return <>{children}</>;

  const navItems = getDashboardNavigation();

  return (
    <div className="flex h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* ===== SIDEBAR ===== */}
      <aside
        className="w-72 flex flex-col overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(13,20,36,0.98) 0%, rgba(10,15,30,0.99) 100%)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Logo */}
        <div className="p-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: 'var(--gradient-brand)', filter: 'blur(40px)' }}
          />
          <div className="relative">
            <div className="flex items-center gap-3 mb-1">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--gradient-brand)' }}
              >
                <Zap size={18} className="text-white" />
              </div>
              <h1
                className="text-2xl font-black tracking-tight"
                style={{ fontFamily: 'Syne, Inter, sans-serif', color: 'white' }}
              >
                Projexi
              </h1>
            </div>
            <div className="flex items-center gap-2 ml-12">
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full capitalize"
                style={{
                  background: 'rgba(124,58,237,0.2)',
                  border: '1px solid rgba(124,58,237,0.4)',
                  color: '#a78bfa',
                }}
              >
                {profile.role}
              </span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Portal</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="nav-item group w-full"
                style={isActive ? {
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.12))',
                  border: '1px solid rgba(124,58,237,0.35)',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(124,58,237,0.15)',
                } : {}}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${item.color} flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
                  style={{ opacity: isActive ? 1 : 0.7 }}
                >
                  <item.icon size={15} className="text-white" />
                </div>
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: item.badge === 'AI'
                        ? 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))'
                        : 'rgba(16,185,129,0.2)',
                      border: item.badge === 'AI'
                        ? '1px solid rgba(124,58,237,0.5)'
                        : '1px solid rgba(16,185,129,0.4)',
                      color: item.badge === 'AI' ? '#a78bfa' : '#6ee7b7',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight size={14} style={{ color: 'var(--accent-cyan)' }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div
          className="p-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div
            className="flex items-center gap-3 p-3 rounded-xl mb-3 transition-all duration-200 cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            onClick={() => navigate('/settings')}
          >
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="w-10 h-10 rounded-xl object-cover glow-ring" />
            ) : (
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--gradient-brand)' }}
              >
                <User size={18} className="text-white" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                {profile.full_name || 'User'}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {profile.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)',
              color: '#fca5a5',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.15)';
              e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.08)';
              e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)';
            }}
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header
          className="px-8 py-4 flex items-center justify-between"
          style={{
            background: 'rgba(10,15,30,0.8)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div>
            <h2
              className="text-xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #f0f4ff, #94a3b8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontFamily: 'Syne, Inter, sans-serif',
              }}
            >
              Welcome back, {profile.full_name?.split(' ')[0] || 'User'} 👋
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* AI Status Pill */}
            <div className="ai-badge animate-float hidden md:flex">
              <Sparkles size={12} />
              <span>AI Active</span>
            </div>

            {/* Notifications */}
            <button
              className="relative p-2.5 rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}
              onClick={() => navigate('/messages')}
            >
              <Bell size={18} />
              {notifications > 0 && (
                <>
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                    style={{ background: '#ef4444' }}
                  />
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                    style={{ background: '#ef4444', animation: 'ping-glow 1.5s cubic-bezier(0,0,0.2,1) infinite' }}
                  />
                </>
              )}
            </button>

            <button
              className="relative p-2.5 rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}
              onClick={() => navigate('/messages')}
            >
              <MessageSquare size={18} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main
          className="flex-1 overflow-auto p-8 animate-fade-in"
          style={{ background: 'var(--bg-primary)' }}
        >
          {children}
        </main>

        {/* ===== PROFESSIONAL FOOTER ===== */}
        <footer
          style={{
            background: 'linear-gradient(180deg, rgba(10,15,30,0.0) 0%, rgba(7,11,20,0.98) 100%)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Main footer grid */}
          <div className="px-8 pt-8 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

              {/* Brand Column */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
                  >
                    <Zap size={15} className="text-white" />
                  </div>
                  <span
                    className="text-lg font-black text-white"
                    style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                  >
                    Projexi
                  </span>
                </div>
                <p className="text-xs leading-relaxed mb-4" style={{ color: '#64748b' }}>
                  The global platform connecting entrepreneurs, investors, and dealers. Powered by AI matchmaking.
                </p>
                {/* Social Icons */}
                <div className="flex items-center gap-2">
                  {[
                    { label: 'X', icon: 'X' },
                    { label: 'Li', icon: 'in' },
                    { label: 'Gh', icon: '⌥' },
                  ].map(s => (
                    <button
                      key={s.label}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.10)',
                        color: '#94a3b8',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'rgba(124,58,237,0.20)';
                        e.currentTarget.style.borderColor = 'rgba(124,58,237,0.40)';
                        e.currentTarget.style.color = '#c4b5fd';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)';
                        e.currentTarget.style.color = '#94a3b8';
                      }}
                    >
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Platform Column */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#7c3aed' }}>
                  Platform
                </p>
                <ul className="space-y-2">
                  {[
                    { label: 'Dashboard', path: '/dashboard' },
                    { label: 'Post an Idea', path: '/post-idea' },
                    { label: 'Find Investors', path: '/find-investors' },
                    { label: 'AI Matchmaking', path: '/recommendations' },
                    { label: 'Skill Matcher', path: '/skill-match' },
                  ].map(link => (
                    <li key={link.label}>
                      <button
                        onClick={() => navigate(link.path)}
                        className="text-xs transition-colors duration-200 text-left"
                        style={{ color: '#64748b' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#cbd5e1'}
                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Community Column */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#06b6d4' }}>
                  Community
                </p>
                <ul className="space-y-2">
                  {[
                    { label: 'Community Feed', path: '/community' },
                    { label: 'Events & Summits', path: '/events' },
                    { label: 'Messages', path: '/messages' },
                    { label: 'Opportunities', path: '/opportunities' },
                    { label: 'Partnerships', path: '/partnerships' },
                  ].map(link => (
                    <li key={link.label}>
                      <button
                        onClick={() => navigate(link.path)}
                        className="text-xs transition-colors duration-200 text-left"
                        style={{ color: '#64748b' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#cbd5e1'}
                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support Column */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#10b981' }}>
                  Support
                </p>
                <ul className="space-y-2">
                  {['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us', 'Report Issue'].map(link => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs transition-colors duration-200"
                        style={{ color: '#64748b' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#cbd5e1'}
                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* AI Status Pill */}
                <div
                  className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style={{
                    background: 'rgba(16,185,129,0.08)',
                    border: '1px solid rgba(16,185,129,0.20)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#10b981', boxShadow: '0 0 6px #10b981' }}
                  />
                  <span className="text-xs font-semibold" style={{ color: '#6ee7b7' }}>
                    All Systems Operational
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            className="px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            {/* Stats Row */}
            <div className="flex items-center gap-4">
              {[
                { label: '10K+ Users', color: '#a78bfa' },
                { label: '$50M+ Raised', color: '#6ee7b7' },
                { label: '500+ Investors', color: '#67e8f9' },
              ].map(stat => (
                <span
                  key={stat.label}
                  className="text-xs font-semibold"
                  style={{ color: stat.color }}
                >
                  {stat.label}
                </span>
              ))}
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-3">
              <span className="text-xs" style={{ color: '#334155' }}>|</span>
              <p className="text-xs" style={{ color: '#475569' }}>
                © 2025{' '}
                <span className="font-semibold" style={{ color: '#7c3aed' }}>Projexi</span>
                {' '}· Built with ❤️ · Powered by AI
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
