import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, DollarSign, BarChart2, PieChart, Target, Sparkles } from 'lucide-react';

export function Portfolio() {
  const { profile } = useAuth();

  // Placeholder stats — will populate when investments API is wired up
  const stats = [
    {
      label: 'Total Invested',
      value: '$0',
      icon: DollarSign,
      color: 'from-green-500 to-teal-600',
      glow: 'rgba(16,185,129,0.3)',
    },
    {
      label: 'Active Investments',
      value: '0',
      icon: Target,
      color: 'from-purple-500 to-cyan-500',
      glow: 'rgba(124,58,237,0.3)',
    },
    {
      label: 'Total Returns',
      value: '0%',
      icon: TrendingUp,
      color: 'from-amber-500 to-orange-500',
      glow: 'rgba(245,158,11,0.3)',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1
          className="text-3xl font-black mb-1"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          Portfolio
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Track your investments and performance.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="stat-card animate-slide-up"
            style={{
              animationDelay: `${i * 0.1}s`,
              animationFillMode: 'both',
              transition: 'box-shadow 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 30px ${stat.glow}`}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-card)'}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center flex-shrink-0`}>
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

      {/* Content Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Holdings & Returns */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div
            className="px-6 py-4 flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.06))',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <BarChart2 size={16} style={{ color: '#6ee7b7' }} />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Holdings &amp; Returns
            </h2>
          </div>
          <div className="p-8 flex flex-col items-center text-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
            >
              <BarChart2 size={28} style={{ color: '#6ee7b7' }} />
            </div>
            <div>
              <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                Investment Tracking
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Fund ideas to see your portfolio grow here. Your holdings and returns will appear automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div
            className="px-6 py-4 flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.06))',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <TrendingUp size={16} style={{ color: '#a78bfa' }} />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Recent Activity
            </h2>
          </div>
          <div className="p-8 flex flex-col items-center text-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <TrendingUp size={28} style={{ color: '#a78bfa' }} />
            </div>
            <div>
              <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                Activity Feed
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Activity will appear as you make investments. Browse opportunities to get started.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className="rounded-2xl p-8 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(6,182,212,0.07))',
          border: '1px solid rgba(124,58,237,0.25)',
        }}
      >
        <Sparkles size={32} className="mx-auto mb-4" style={{ color: '#a78bfa' }} />
        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Start Building Your Portfolio
        </h3>
        <p className="text-sm mb-5 max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Browse AI-matched investment opportunities and fund the ideas you believe in.
        </p>
        <a href="/opportunities" className="btn-primary inline-flex">
          <Target size={16} />
          Browse Opportunities
        </a>
      </div>
    </div>
  );
}
