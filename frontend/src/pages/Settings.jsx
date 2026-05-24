import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, MapPin, Phone, Shield, Star, CheckCircle, Clock } from 'lucide-react';

export function Settings() {
  const { profile, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    bio: profile?.bio || '',
    location: profile?.location || '',
    phone: profile?.phone || '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await updateProfile(formData);
      setIsSuccess(true);
      setMessage('Profile updated successfully!');
    } catch (error) {
      setIsSuccess(false);
      setMessage('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1
          className="text-3xl font-black mb-1"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your account and profile settings</p>
      </div>

      {/* Profile Information Card */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Card Header */}
        <div
          className="px-6 py-4 flex items-center gap-2"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(6,182,212,0.06))',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <User size={16} style={{ color: '#a78bfa' }} />
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Profile Information
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Avatar + Identity */}
          <div className="flex items-center gap-5">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt=""
                className="w-20 h-20 rounded-2xl object-cover glow-ring"
              />
            ) : (
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--gradient-brand)' }}
              >
                <User size={32} className="text-white" />
              </div>
            )}
            <div>
              <h3 className="font-bold text-lg mb-0.5" style={{ color: 'var(--text-primary)' }}>
                {profile?.full_name || 'User'}
              </h3>
              <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                {profile?.email}
              </p>
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full capitalize"
                style={{
                  background: 'rgba(124,58,237,0.2)',
                  border: '1px solid rgba(124,58,237,0.4)',
                  color: '#c4b5fd',
                }}
              >
                {profile?.role}
              </span>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              Full Name
            </label>
            <input
              type="text"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              className="input-field"
              placeholder="Your full name"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={4}
              className="input-field resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          {/* Location + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                <MapPin size={13} /> Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field"
                placeholder="City, Country"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                <Phone size={13} /> Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          {/* Feedback Message */}
          {message && (
            <div
              className="p-4 rounded-xl text-sm font-medium"
              style={{
                background: isSuccess ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                border: `1px solid ${isSuccess ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                color: isSuccess ? '#6ee7b7' : '#fca5a5',
              }}
            >
              {message}
            </div>
          )}

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>

      {/* Account Status Card */}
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
          <Shield size={16} style={{ color: '#6ee7b7' }} />
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Account Status
          </h2>
        </div>

        <div className="p-6 space-y-4">
          {/* Verification Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {profile?.verified
                ? <CheckCircle size={16} style={{ color: '#10b981' }} />
                : <Clock size={16} style={{ color: '#f59e0b' }} />
              }
              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Verification Status
              </span>
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: profile?.verified ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                border: `1px solid ${profile?.verified ? 'rgba(16,185,129,0.35)' : 'rgba(245,158,11,0.35)'}`,
                color: profile?.verified ? '#6ee7b7' : '#fcd34d',
              }}
            >
              {profile?.verified ? '✓ Verified' : 'Pending'}
            </span>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />

          {/* Credibility Score */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star size={16} style={{ color: '#a78bfa' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Credibility Score
              </span>
            </div>
            <span
              className="text-2xl font-black"
              style={{ color: '#a78bfa', fontFamily: 'Syne, sans-serif' }}
            >
              {profile?.rating || 0}
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>/100</span>
            </span>
          </div>

          {/* Score bar */}
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${profile?.rating || 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
