import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Users, Clock, Send, X, Wifi, MessageCircle, MapPin, CheckCircle2, Lock, Zap, ChevronRight } from 'lucide-react';
import { eventsApi } from '../lib/api';

// Simulated attendee messages per event
const SEED_MESSAGES = [
  { id: 1, author: 'Priya N.', text: 'Excited for this summit! Anyone from FinTech space?', time: '09:12', mine: false },
  { id: 2, author: 'Rahul S.', text: 'Yes! I\'m from a FinTech startup. Looking forward to meeting!', time: '09:15', mine: false },
  { id: 3, author: 'Sneha K.', text: 'Can we set up a pre-event meeting?', time: '09:18', mine: false },
];

function EventMicroHub({ event, onClose, profile }) {
  const [messages, setMessages] = useState(SEED_MESSAGES);
  const [input, setInput] = useState('');
  const [attendees] = useState([
    { id: 'a1', name: 'Priya N.', role: 'Entrepreneur' },
    { id: 'a2', name: 'Rahul S.', role: 'Entrepreneur' },
    { id: 'a3', name: 'Sneha K.', role: 'Investor' },
    { id: 'a4', name: 'Vikram P.', role: 'Investor' },
    { id: 'a5', name: profile?.full_name || 'You', role: profile?.role || 'member' },
  ]);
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-end"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="h-full w-full max-w-xl flex flex-col animate-slide-right"
        style={{
          background: 'linear-gradient(180deg, #0d1424 0%, #070b14 100%)',
          borderLeft: '1px solid rgba(124,58,237,0.3)',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Hub Header */}
        <div
          className="p-5 flex items-center gap-3"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            borderBottom: '1px solid rgba(124,58,237,0.2)',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--gradient-brand)' }}
          >
            <Wifi size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Private Event Hub</p>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7' }}
              >
                🟢 Live
              </span>
            </div>
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>{event.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Attendees Strip */}
        <div
          className="px-5 py-3 flex items-center gap-3 overflow-x-auto"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <span className="text-xs font-semibold flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
            {attendees.length} Verified Attendees:
          </span>
          <div className="flex gap-2">
            {attendees.map(a => (
              <div
                key={a.id}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'var(--gradient-brand)', color: 'white' }}
                >
                  {a.name.charAt(0)}
                </div>
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {a.id === 'a5' ? 'You' : a.name}
                </span>
                <span
                  className="text-xs px-1.5 rounded-full capitalize"
                  style={{
                    background: a.role === 'investor' ? 'rgba(6,182,212,0.15)' : 'rgba(124,58,237,0.15)',
                    color: a.role === 'investor' ? '#67e8f9' : '#a78bfa',
                  }}
                >
                  {a.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          <div
            className="rounded-xl p-3 text-xs text-center"
            style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', color: '#a78bfa' }}
          >
            🔒 Private hub — only verified attendees of "{event.title}" can see this
          </div>

          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`hub-message max-w-xs ${msg.mine ? 'mine' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold" style={{ color: msg.mine ? '#a78bfa' : '#67e8f9' }}>
                    {msg.mine ? 'You' : msg.author}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{msg.time}</span>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div
          className="p-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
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

export function Events() {
  const { profile } = useAuth();
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [registeredIds, setRegisteredIds] = useState(new Set());
  const [hubEvent, setHubEvent] = useState(null);

  useEffect(() => { loadEvents(); }, [filter]);

  const loadEvents = async () => {
    try {
      const { events } = await eventsApi.getEvents(50);
      const filtered = filter === 'all' ? events : events.filter(e => e.event_type === filter);
      setEvents(filtered);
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
      } else {
        console.error('Error registering for event:', error);
      }
    }
  };

  const isRegistered = (eventId) => registeredIds.has(eventId);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-glow" style={{ background: 'var(--gradient-brand)' }}>
          <Calendar size={28} className="text-white" />
        </div>
        <p className="text-sm animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {hubEvent && (
        <EventMicroHub event={hubEvent} onClose={() => setHubEvent(null)} profile={profile} />
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
            <Calendar size={20} className="text-white" />
          </div>
          <h1 className="section-header text-4xl">Events & Summits</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          Register for events and join exclusive private networking hubs
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Events', value: events.length, color: 'from-amber-500 to-orange-500', icon: Calendar },
          { label: 'You\'re Attending', value: registeredIds.size, color: 'from-green-500 to-teal-500', icon: CheckCircle2 },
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

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.length === 0 ? (
          <div
            className="col-span-full rounded-2xl p-16 text-center"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
          >
            <Calendar size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Events Found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Check back later for upcoming events and summits</p>
          </div>
        ) : (
          events.map((event, i) => {
            const registered = isRegistered(event.id);
            const eventDate = new Date(event.date);

            return (
              <div
                key={event.id}
                className="card p-0 overflow-hidden animate-slide-up"
                style={{ animationDelay: `${i * 0.08}s`, animationFillMode: 'both' }}
              >
                {/* Event Color Banner */}
                <div
                  className="h-2"
                  style={{
                    background: `linear-gradient(90deg, hsl(${(i * 60) % 360}, 70%, 50%), hsl(${(i * 60 + 60) % 360}, 70%, 45%))`,
                  }}
                />

                <div className="p-6">
                  {/* Date Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold"
                      style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#fcd34d' }}
                    >
                      <Calendar size={12} />
                      {eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    {registered && (
                      <span className="badge badge-green flex items-center gap-1">
                        <CheckCircle2 size={10} /> Registered
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
                    {event.title}
                  </h3>
                  <p className="text-sm mb-5 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {event.description}
                  </p>

                  {/* Meta */}
                  <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <Clock size={12} />
                      {eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <MapPin size={12} />
                        {event.location}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    {registered ? (
                      <button
                        onClick={() => setHubEvent(event)}
                        className="btn-primary w-full justify-center"
                        style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
                      >
                        <Wifi size={15} />
                        Enter Private Hub
                        <ChevronRight size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRegister(event)}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
                        style={{
                          background: 'rgba(245,158,11,0.12)',
                          border: '1px solid rgba(245,158,11,0.3)',
                          color: '#fcd34d',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'rgba(245,158,11,0.2)';
                          e.currentTarget.style.borderColor = 'rgba(245,158,11,0.5)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = 'rgba(245,158,11,0.12)';
                          e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)';
                        }}
                      >
                        <Zap size={15} />
                        Register & Unlock Hub
                      </button>
                    )}

                    {!registered && (
                      <div
                        className="flex items-center gap-2 justify-center text-xs py-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Lock size={11} />
                        Private hub unlocks after registration
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
