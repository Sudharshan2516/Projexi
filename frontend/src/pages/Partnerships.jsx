import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { connectionsApi } from '../lib/api';
import { Users, CheckCircle, XCircle, Clock } from 'lucide-react';

export function Partnerships() {
  const { profile } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    load();
  }, [profile]);

  const load = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const data = await connectionsApi.getConnections(profile.id);
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await connectionsApi.updateStatus(id, status);
      await load();
    } catch (e) {
      console.error(e);
      alert('Failed to update partnership');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#7c3aed' }}></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#ffffff' }}>Partnerships</h1>
        <p style={{ color: '#94a3b8' }}>View and manage your partnership requests and connections</p>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Users size={18} style={{ color: '#a78bfa' }} />
          <span className="font-medium" style={{ color: '#cbd5e1' }}>All Partnerships</span>
        </div>
        {items.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={40} className="mx-auto mb-4" style={{ color: '#334155' }} />
            <p style={{ color: '#64748b' }}>No partnerships found.</p>
          </div>
        ) : (
          <div>
            {items.map((c) => (
              <div
                key={c.id}
                className="p-4 flex items-center justify-between transition-colors duration-200"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
              >
                <div className="flex items-center gap-3">
                  {c.status === 'accepted' && <CheckCircle size={18} style={{ color: '#10b981' }} />}
                  {c.status === 'rejected' && <XCircle size={18} style={{ color: '#ef4444' }} />}
                  {c.status === 'pending' && <Clock size={18} style={{ color: '#f59e0b' }} />}
                  <div>
                    <p className="font-semibold" style={{ color: '#ffffff' }}>
                      {c.status === 'pending' ? 'Pending' : c.status === 'accepted' ? 'Accepted' : 'Rejected'} partnership
                    </p>
                    <p className="text-sm" style={{ color: '#64748b' }}>Created {new Date(c.created_at).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {c.status === 'pending' && (
                    <>
                      <button
                        onClick={() => updateStatus(c.id, 'accepted')}
                        disabled={updatingId === c.id}
                        className="btn-success px-3 py-1.5 text-sm"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => updateStatus(c.id, 'rejected')}
                        disabled={updatingId === c.id}
                        className="btn-danger px-3 py-1.5 text-sm"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {c.status !== 'pending' && (
                    <span
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize"
                      style={{
                        background: c.status === 'accepted' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.12)',
                        color: c.status === 'accepted' ? '#6ee7b7' : '#fca5a5',
                        border: c.status === 'accepted' ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.25)',
                      }}
                    >
                      {c.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
