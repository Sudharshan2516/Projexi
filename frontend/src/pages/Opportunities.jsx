import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ideasApi } from '../lib/api';
import { DollarSign, Eye, Briefcase } from 'lucide-react';

export function Opportunities() {
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { ideas } = await ideasApi.getIdeas(50);
        const activeIdeas = ideas.filter((i) => i.status === 'active');
        setIdeas(activeIdeas);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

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
        <h1 className="text-2xl font-bold" style={{ color: '#ffffff' }}>Opportunities</h1>
        <p style={{ color: '#94a3b8' }}>Browse active ideas and fund the ones you believe in.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ideas.length === 0 ? (
          <div className="col-span-full card p-12 text-center">
            <Briefcase size={40} className="mx-auto mb-4" style={{ color: '#475569' }} />
            <p style={{ color: '#94a3b8' }}>No active ideas at the moment.</p>
          </div>
        ) : (
          ideas.map((idea) => {
            const progress = Math.min(100, (Number(idea.funding_received) / Number(idea.funding_goal)) * 100);
            return (
              <div key={idea.id} className="card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold mb-1 truncate" style={{ color: '#ffffff' }}>{idea.title}</h3>
                    <p className="text-sm mb-3" style={{ color: '#94a3b8' }}>Industry: {idea.industry}</p>
                    <div className="text-sm flex items-center gap-4 mb-3" style={{ color: '#64748b' }}>
                      <span className="flex items-center gap-1" style={{ color: '#6ee7b7' }}>
                        <DollarSign size={14} />
                        {Number(idea.funding_received).toLocaleString()} / {Number(idea.funding_goal).toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={14} /> {idea.views || 0} views
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{Math.round(progress)}% funded</p>
                  </div>
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => navigate(`/ideas/${idea.id}`)}
                      className="btn-primary text-sm"
                    >
                      View & Fund
                    </button>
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
