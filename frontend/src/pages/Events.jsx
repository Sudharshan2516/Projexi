import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  Calendar, Users, Clock, Send, X, Wifi, MessageCircle, MapPin,
  CheckCircle2, Lock, Zap, ChevronRight, Plus, Image, Globe,
  Layers, Video, Handshake, Presentation, Star, Search
} from 'lucide-react';
import { eventsApi } from '../lib/api';

// ─── Constants ────────────────────────────────────────────────────────────────
const SEED_MESSAGES = [
  { id: 1, author: 'Priya N.', text: 'Excited for this summit! Anyone from FinTech space?', time: '09:12', mine: false },
  { id: 2, author: 'Rahul S.', text: "Yes! I'm from a FinTech startup. Looking forward to meeting!", time: '09:15', mine: false },
  { id: 3, author: 'Sneha K.', text: 'Can we set up a pre-event meeting?', time: '09:18', mine: false },
];

const EVENT_TYPES = [
  { value: 'all', label: 'All', icon: Star },
  { value: 'summit', label: 'Summit', icon: Globe },
  { value: 'workshop', label: 'Workshop', icon: Layers },
  { value: 'networking', label: 'Networking', icon: Handshake },
  { value: 'webinar', label: 'Webinar', icon: Video },
  { value: 'demo-day', label: 'Demo Day', icon: Presentation },
];

const TYPE_STYLES = {
  summit:     { bg: 'rgba(245,158,11,0.15)',  border: 'rgba(245,158,11,0.4)',  color: '#fcd34d',  label: 'Summit' },
  workshop:   { bg: 'rgba(124,58,237,0.15)',  border: 'rgba(124,58,237,0.4)',  color: '#c4b5fd',  label: 'Workshop' },
  networking: { bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.4)',  color: '#6ee7b7',  label: 'Networking' },
  webinar:    { bg: 'rgba(6,182,212,0.15)',   border: 'rgba(6,182,212,0.4)',   color: '#67e8f9',  label: 'Webinar' },
  'demo-day': { bg: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.4)', color: '#f9a8d4', label: 'Demo Day' },
  other:      { bg: 'rgba(100,116,139,0.15)', border: 'rgba(100,116,139,0.4)', color: '#94a3b8', label: 'Other' },
};

// ─── Placeholder images per type ──────────────────────────────────────────────
const PLACEHOLDER_GRADIENTS = {
  summit:     'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  workshop:   'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
  networking: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
  webinar:    'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
  'demo-day': 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  other:      'linear-gradient(135deg, #475569 0%, #1e293b 100%)',
};

// ─── Private Hub Modal ────────────────────────────────────────────────────────
function EventMicroHub({ event, onClose, profile }) {
  const [messages, setMessages] = useState(SEED_MESSAGES);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(),
      author: profile?.full_name?.split(' ')[0] || 'You',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mine: true,
    }]);
    setInput('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}>
      <div
        className="h-full w-full max-w-xl flex flex-col"
        style={{
          background: 'linear-gradient(180deg, #0d1424 0%, #070b14 100%)',
          borderLeft: '1px solid rgba(124,58,237,0.3)',
          boxShadow: '-20px 0 80px rgba(0,0,0,0.6)',
          animation: 'slideInRight 0.35s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Header */}
        <div className="p-5 flex items-center gap-3" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))', borderBottom: '1px solid rgba(124,58,237,0.2)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
            <Wifi size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Private Event Hub</p>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7' }}>🟢 Live</span>
            </div>
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>{event.title}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl transition-all duration-200" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          <div className="rounded-xl p-3 text-xs text-center" style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', color: '#a78bfa' }}>
            🔒 Private hub — only verified attendees of "{event.title}" can see this
          </div>
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
              <div
                className="max-w-xs px-4 py-3 rounded-2xl"
                style={msg.mine
                  ? { background: 'var(--gradient-brand)', color: '#fff' }
                  : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }
                }
              >
                {!msg.mine && <p className="text-xs font-bold mb-1" style={{ color: '#67e8f9' }}>{msg.author}</p>}
                <p className="text-sm">{msg.text}</p>
                <p className="text-xs mt-1 opacity-60">{msg.time}</p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Message attendees..."
              className="input-field flex-1 text-sm"
            />
            <button onClick={sendMessage} className="btn-primary px-4">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Create Event Modal ───────────────────────────────────────────────────────
function CreateEventModal({ profile, onClose, onCreated }) {
  const [form, setForm] = useState({
    title: '', description: '', date: '', location: '',
    image_url: '', event_type: 'other', max_attendees: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [previewImg, setPreviewImg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.description || !form.date || !form.location) {
      setError('Please fill all required fields');
      return;
    }
    setSaving(true);
    try {
      await eventsApi.createEvent({
        ...form,
        organizer_id: profile.id,
        max_attendees: Number(form.max_attendees) || 0,
      });
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create event');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUrlChange = (url) => {
    setForm(f => ({ ...f, image_url: url }));
    setPreviewImg(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}>
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{
          background: '#0d1424',
          border: '1px solid rgba(124,58,237,0.3)',
          boxShadow: '0 25px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(124,58,237,0.1)',
          animation: 'fadeInUp 0.3s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Modal header */}
        <div className="p-6 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
              <Calendar size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Create Event</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Fill in the details to publish your event</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Image preview */}
          <div
            className="relative w-full h-40 rounded-xl overflow-hidden flex items-center justify-center"
            style={{
              background: previewImg ? 'transparent' : (PLACEHOLDER_GRADIENTS[form.event_type] || PLACEHOLDER_GRADIENTS.other),
              border: '2px dashed rgba(124,58,237,0.3)',
            }}
          >
            {previewImg ? (
              <img src={previewImg} alt="Event banner" className="w-full h-full object-cover" onError={() => setPreviewImg('')} />
            ) : (
              <div className="flex flex-col items-center gap-2 opacity-60">
                <Image size={32} className="text-white" />
                <span className="text-xs text-white font-medium">Banner preview</span>
              </div>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              Banner Image URL
            </label>
            <input
              type="url"
              value={form.image_url}
              onChange={e => handleImageUrlChange(e.target.value)}
              className="input-field"
              placeholder="https://images.unsplash.com/..."
            />
            <p className="text-xs mt-1" style={{ color: 'var(--text-dim)' }}>Paste any public image URL to use as your event banner</p>
          </div>

          {/* Title + Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Event Title <span style={{ color: '#a78bfa' }}>*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                className="input-field"
                placeholder="e.g., FinTech Summit 2025"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Event Type</label>
              <select
                value={form.event_type}
                onChange={e => setForm(f => ({ ...f, event_type: e.target.value }))}
                className="select-field"
              >
                {EVENT_TYPES.filter(t => t.value !== 'all').map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              Description <span style={{ color: '#a78bfa' }}>*</span>
            </label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              className="input-field resize-none"
              rows={3}
              placeholder="What will attendees experience at this event?"
              required
            />
          </div>

          {/* Date + Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Date & Time <span style={{ color: '#a78bfa' }}>*</span>
              </label>
              <input
                type="datetime-local"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Location <span style={{ color: '#a78bfa' }}>*</span>
              </label>
              <input
                type="text"
                value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                className="input-field"
                placeholder="Mumbai / Online / Hybrid"
                required
              />
            </div>
          </div>

          {/* Max Attendees */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Max Attendees (0 = unlimited)</label>
            <input
              type="number"
              min="0"
              value={form.max_attendees}
              onChange={e => setForm(f => ({ ...f, max_attendees: e.target.value }))}
              className="input-field"
              placeholder="500"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}>
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? (
                <><span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block" /> Publishing...</>
              ) : (
                <><Calendar size={15} /> Publish Event</>
              )}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Event Card ────────────────────────────────────────────────────────────────
function EventCard({ event, index, registered, onRegister, onEnterHub }) {
  const typeStyle = TYPE_STYLES[event.event_type] || TYPE_STYLES.other;
  const gradient = PLACEHOLDER_GRADIENTS[event.event_type] || PLACEHOLDER_GRADIENTS.other;
  const eventDate = new Date(event.date);
  const isUpcoming = eventDate > new Date();

  return (
    <div
      className="rounded-2xl overflow-hidden animate-slide-up flex flex-col"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        animationDelay: `${index * 0.07}s`,
        animationFillMode: 'both',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Banner Image */}
      <div className="relative w-full overflow-hidden" style={{ height: '180px' }}>
        {event.image_url ? (
          <img
            src={event.image_url}
            alt={event.title}
            className="w-full h-full object-cover"
            style={{ transition: 'transform 0.4s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            onError={e => { e.currentTarget.style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: gradient }}>
            <div className="text-center">
              <Calendar size={40} className="mx-auto mb-2 text-white opacity-80" />
              <p className="text-white/70 text-sm font-medium">{typeStyle.label}</p>
            </div>
          </div>
        )}

        {/* Overlay gradient at bottom */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(7,11,20,0.85) 0%, transparent 60%)' }} />

        {/* Badges on image */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-lg backdrop-blur-sm"
            style={{ background: typeStyle.bg, border: `1px solid ${typeStyle.border}`, color: typeStyle.color }}
          >
            {typeStyle.label}
          </span>
          {registered && (
            <span className="badge badge-green flex items-center gap-1 backdrop-blur-sm">
              <CheckCircle2 size={10} /> Registered
            </span>
          )}
        </div>

        {/* Date on image */}
        <div className="absolute bottom-3 left-3">
          <p className="text-white font-bold text-xs flex items-center gap-1.5">
            <Calendar size={11} />
            {eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-2 leading-tight" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
          {event.title}
        </h3>
        <p className="text-sm mb-4 line-clamp-2 flex-1" style={{ color: 'var(--text-secondary)' }}>
          {event.description}
        </p>

        {/* Meta */}
        <div className="space-y-1.5 mb-5">
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <Clock size={12} style={{ flexShrink: 0 }} />
            {eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            <span>·</span>
            <span>{isUpcoming ? '🟢 Upcoming' : '⏰ Ended'}</span>
          </div>
          {event.location && (
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <MapPin size={12} style={{ flexShrink: 0 }} />
              {event.location}
            </div>
          )}
          {event.max_attendees > 0 && (
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Users size={12} style={{ flexShrink: 0 }} />
              Up to {event.max_attendees} attendees
            </div>
          )}
        </div>

        {/* CTA */}
        {registered ? (
          <button
            onClick={() => onEnterHub(event)}
            className="btn-primary w-full justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
          >
            <Wifi size={15} /> Enter Private Hub <ChevronRight size={14} />
          </button>
        ) : (
          <>
            <button
              onClick={() => onRegister(event)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 mb-2"
              style={{
                background: `linear-gradient(135deg, ${typeStyle.bg}, rgba(124,58,237,0.08))`,
                border: `1px solid ${typeStyle.border}`,
                color: typeStyle.color,
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <Zap size={15} /> Register &amp; Unlock Hub
            </button>
            <div className="flex items-center gap-2 justify-center text-xs" style={{ color: 'var(--text-dim)' }}>
              <Lock size={10} /> Private hub unlocks after registration
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Main Events Page ─────────────────────────────────────────────────────────
export function Events() {
  const { profile } = useAuth();
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [registeredIds, setRegisteredIds] = useState(new Set());
  const [hubEvent, setHubEvent] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => { loadEvents(); }, []);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const { events } = await eventsApi.getEvents(50);
      setEvents(events || []);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    if (!profile) return;
    try {
      await eventsApi.register(event.id, profile.id);
      setRegisteredIds(prev => new Set([...prev, event.id]));
    } catch (error) {
      if (error.message?.includes('Already registered')) {
        setRegisteredIds(prev => new Set([...prev, event.id]));
      }
    }
  };

  const filtered = events.filter(e => {
    const matchesType = filter === 'all' || e.event_type === filter;
    const q = search.toLowerCase();
    const matchesSearch = !q || e.title.toLowerCase().includes(q) || e.description?.toLowerCase().includes(q) || e.location?.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
          <Calendar size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {hubEvent && <EventMicroHub event={hubEvent} onClose={() => setHubEvent(null)} profile={profile} />}
      {showCreate && <CreateEventModal profile={profile} onClose={() => setShowCreate(false)} onCreated={loadEvents} />}

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
              <Calendar size={20} className="text-white" />
            </div>
            <h1 className="section-header text-4xl">Events &amp; Summits</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>Register for events and join exclusive private networking hubs</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          <Plus size={16} /> Create Event
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Events', value: events.length, color: 'from-amber-500 to-orange-500', icon: Calendar },
          { label: "You're Attending", value: registeredIds.size, color: 'from-green-500 to-teal-500', icon: CheckCircle2 },
          { label: 'Private Hubs', value: registeredIds.size, color: 'from-purple-500 to-cyan-500', icon: Wifi },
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

      {/* Search + Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search events by name, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {EVENT_TYPES.map(t => (
            <button
              key={t.value}
              onClick={() => setFilter(t.value)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
              style={filter === t.value
                ? { background: 'var(--gradient-brand)', color: '#fff', boxShadow: '0 4px 12px rgba(124,58,237,0.3)' }
                : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }
              }
            >
              <t.icon size={12} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl p-16 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <Calendar size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Events Found</h3>
          <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
            {search || filter !== 'all' ? 'Try adjusting your search or filters' : 'Be the first to create an event!'}
          </p>
          <button onClick={() => setShowCreate(true)} className="btn-primary">
            <Plus size={15} /> Create First Event
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              index={i}
              registered={registeredIds.has(event.id)}
              onRegister={handleRegister}
              onEnterHub={setHubEvent}
            />
          ))}
        </div>
      )}
    </div>
  );
}
