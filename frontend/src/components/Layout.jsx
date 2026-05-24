import { useAuth } from '../contexts/AuthContext';
import {
  Bell, MessageSquare, LogOut, User, Home, Briefcase, Users,
  TrendingUp, Calendar, Settings, Shield, Zap, Target, Sparkles,
  GitBranch, ChevronRight, Activity
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { notificationsApi } from '../lib/api';

export function Layout({ children }) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    if (profile?.id) {
      loadNotificationCount();
      // Poll for new notifications every 30 seconds
      const interval = setInterval(loadNotificationCount, 30000);
      return () => clearInterval(interval);
    }
  }, [profile]);

  const loadNotificationCount = async () => {
    try {
      if (profile?.id) {
        const { count } = await notificationsApi.getUnreadCount(profile.id);
        setNotificationCount(count || 0);
      }
    } catch (error) {
      console.error('Error loading notification count:', error);
    }
  };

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
      { icon: Home,         label: 'Dashboard', path: '/dashboard', color: 'from-purple-500 to-cyan-500' },
      { icon: MessageSquare,label: 'Messages',  path: '/messages',  color: 'from-blue-500 to-purple-500' },
      { icon: Users,        label: 'Community', path: '/community', color: 'from-pink-500 to-purple-500' },
      { icon: Calendar,     label: 'Events',    path: '/events',    color: 'from-amber-500 to-orange-500' },
      { icon: Settings,     label: 'Settings',  path: '/settings',  color: 'from-slate-500 to-slate-400' },
    ];

    if (profile?.role === 'entrepreneur') {
      baseNav.splice(1, 0,
        { icon: Briefcase,  label: 'My Ideas',       path: '/my-ideas',       color: 'from-violet-500 to-purple-500' },
        { icon: TrendingUp, label: 'Find Investors',  path: '/find-investors', color: 'from-cyan-500 to-teal-500',   badge: 'AI' },
        { icon: GitBranch,  label: 'Skill Matcher',   path: '/skill-match',    color: 'from-pink-500 to-rose-500',   badge: 'New' },
      );
    } else if (profile?.role === 'investor') {
      baseNav.splice(1, 0,
        { icon: Briefcase,  label: 'Opportunities', path: '/opportunities',  color: 'from-cyan-500 to-blue-500' },
        { icon: Target,     label: 'AI Matches',    path: '/recommendations', color: 'from-purple-500 to-pink-500', badge: 'AI' },
        { icon: TrendingUp, label: 'Portfolio',     path: '/portfolio',      color: 'from-green-500 to-teal-500' },
      );
    } else if (profile?.role === 'dealer') {
      baseNav.splice(1, 0,
        { icon: Briefcase,  label: 'My Products',  path: '/my-products',  color: 'from-amber-500 to-yellow-500' },
        { icon: TrendingUp, label: 'Opportunities',path: '/opportunities', color: 'from-cyan-500 to-blue-500' },
        { icon: Users,      label: 'Find Clients', path: '/find-clients', color: 'from-pink-500 to-rose-500' },
      );
    } else if (profile?.role === 'admin') {
      baseNav.unshift({ icon: Shield, label: 'Admin Panel', path: '/admin', color: 'from-red-500 to-orange-500' });
    }

    return baseNav;
  };

  if (!profile) return <>{children}</>;

  const navItems = getDashboardNavigation();
  const currentPage = navItems.find(n => n.path === location.pathname)?.label || 'Dashboard';

  return (
    <div className="flex h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* ===== SIDEBAR ===== */}
      <aside
        className="w-72 flex flex-col overflow-hidden relative"
        style={{
          background: 'linear-gradient(180deg, rgba(13,20,36,0.99) 0%, rgba(7,11,20,1) 100%)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Decorative background orbs */}
        <div className="absolute top-0 left-0 w-48 h-48 pointer-events-none" style={{ background: 'radial-gradient(circle at 0% 0%, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-20 right-0 w-40 h-40 pointer-events-none" style={{ background: 'radial-gradient(circle at 100% 100%, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />

        {/* Logo */}
        <div className="p-6 relative">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 animate-neon-pulse"
              style={{ background: 'var(--gradient-brand)', boxShadow: '0 4px 20px rgba(124,58,237,0.4)' }}
            >
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight leading-none" style={{ fontFamily: 'Syne, Inter, sans-serif', color: 'white' }}>
                Projexi
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981', boxShadow: '0 0 4px #10b981' }} />
                <span className="text-xs capitalize" style={{ color: '#6ee7b7' }}>{profile.role} Portal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="nav-item group w-full relative"
                style={isActive ? {
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.22), rgba(6,182,212,0.10))',
                  border: '1px solid rgba(124,58,237,0.3)',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(124,58,237,0.12)',
                } : {}}
              >
                {/* Active left bar */}
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-full"
                    style={{ background: 'var(--gradient-brand)', boxShadow: '0 0 8px rgba(124,58,237,0.8)' }}
                  />
                )}

                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${item.color} flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}
                  style={{ opacity: isActive ? 1 : 0.65 }}
                >
                  <item.icon size={15} className="text-white" />
                </div>

                <span className="flex-1 text-left text-sm">{item.label}</span>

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

                {isActive && <ChevronRight size={13} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />}
              </button>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div className="p-4 relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {/* Profile card */}
          <div
            className="flex items-center gap-3 p-3 rounded-xl mb-3 cursor-pointer transition-all duration-200 group"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            onClick={() => navigate('/settings')}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.1)';
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.25)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            }}
          >
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="w-10 h-10 rounded-xl object-cover glow-ring" />
            ) : (
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-brand)' }}>
                <User size={18} className="text-white" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                {profile.full_name || 'User'}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{profile.email}</p>
            </div>
            <Settings size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'; }}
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
            background: 'rgba(10,15,30,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div>
            <h2
              className="text-xl font-bold leading-tight"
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
            <div className="ai-badge hidden md:flex items-center gap-1.5">
              <Activity size={12} style={{ color: '#10b981' }} />
              <span>AI Active</span>
            </div>

            {/* Notifications */}
            <button
              className="relative p-3 rounded-xl transition-all duration-200"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
              onClick={() => navigate('/notifications')}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.background = 'var(--bg-card-hover)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.background = 'var(--bg-elevated)';
              }}
            >
              <Bell size={18} />
              {notificationCount > 0 && (
                <>
                  <span 
                    className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff', boxShadow: '0 2px 8px rgba(239,68,68,0.4)' }}
                  >
                    {notificationCount > 99 ? '99+' : notificationCount}
                  </span>
                </>
              )}
            </button>

            <button
              className="relative p-3 rounded-xl transition-all duration-200"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
              onClick={() => navigate('/messages')}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.background = 'var(--bg-card-hover)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.background = 'var(--bg-elevated)';
              }}
            >
              <MessageSquare size={18} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8 animate-fade-in" style={{ background: 'var(--bg-primary)' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
