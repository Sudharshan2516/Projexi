import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ideasApi } from '../lib/api';
import {
  Lightbulb,
  Plus,
  DollarSign,
  Eye,
  TrendingUp,
  Sparkles,
  Clock,
} from 'lucide-react';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
  'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  'linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)',
  'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
];

function formatCurrency(val) {
  if (!val && val !== 0) return '$0';
  return '$' + Number(val).toLocaleString();
}

export function MyIdeas() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIdeas() {
      try {
        // Fetch ideas directly for this entrepreneur
        const data = await ideasApi.getIdeasByEntrepreneur(profile?.id, 50);
        const all = Array.isArray(data) ? data : data?.ideas ?? [];
        console.log('My ideas:', all);
        setIdeas(all);
      } catch (err) {
        console.error('Failed to load ideas:', err);
        setIdeas([]);
      } finally {
        setLoading(false);
      }
    }
    fetchIdeas();
  }, [profile]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
        }}
      >
        <div
          style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '1rem',
            background: 'var(--gradient-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'glow 2s ease-in-out infinite',
          }}
          className="animate-glow"
        >
          <Sparkles size={28} color="#fff" />
        </div>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            fontWeight: 500,
            animation: 'pulse 1.5s ease-in-out infinite',
          }}
          className="animate-pulse"
        >
          Loading your ideas...
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2.5rem',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '1.875rem',
              fontWeight: 900,
              color: 'var(--text-primary)',
              fontFamily: 'Syne, sans-serif',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            My Ideas
          </h1>
          <p
            style={{
              color: 'var(--text-secondary)',
              marginTop: '0.4rem',
              fontSize: '0.95rem',
            }}
          >
            Create, track and manage your startup ideas.
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => navigate('/post-idea')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Plus size={18} />
          New Idea
        </button>
      </div>

      {/* Empty State */}
      {ideas.length === 0 ? (
        <div
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '1.25rem',
            padding: '4rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
          }}
        >
          <div
            style={{
              width: '5rem',
              height: '5rem',
              borderRadius: '1.25rem',
              background: 'rgba(124,58,237,0.15)',
              border: '1px solid rgba(124,58,237,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 32px rgba(124,58,237,0.2)',
            }}
          >
            <Lightbulb size={40} color="#a78bfa" />
          </div>
          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: 0,
            }}
          >
            No Ideas Yet
          </h3>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            You haven't posted any startup ideas yet. Share your vision with the world!
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate('/post-idea')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Plus size={18} />
            Post Your First Idea
          </button>
        </div>
      ) : (
        /* Ideas Grid */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.25rem',
          }}
          className="ideas-grid"
        >
          {ideas.map((idea, index) => {
            const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];
            const fundingGoal = Number(idea.funding_goal) || 0;
            const fundingReceived = Number(idea.funding_received) || 0;
            const progress = fundingGoal > 0 ? Math.min((fundingReceived / fundingGoal) * 100, 100) : 0;
            const isActive = idea.status === 'active';

            return (
              <div
                key={idea.id}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Color Banner */}
                <div
                  style={{
                    height: '7rem',
                    background: gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      width: '3rem',
                      height: '3rem',
                      background: 'rgba(255,255,255,0.15)',
                      borderRadius: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Lightbulb size={24} color="#fff" />
                  </div>
                  {/* Status Badge */}
                  <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem' }}>
                    <span className={isActive ? 'badge badge-green' : 'badge badge-amber'}>
                      {idea.status ?? 'pending'}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '1rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <h3
                      style={{
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        margin: 0,
                        fontSize: '1rem',
                        lineHeight: 1.3,
                        flex: 1,
                      }}
                    >
                      {idea.title ?? 'Untitled Idea'}
                    </h3>
                    {idea.industry && (
                      <span className="badge badge-purple" style={{ whiteSpace: 'nowrap' }}>
                        {idea.industry}
                      </span>
                    )}
                  </div>

                  {idea.description && (
                    <p
                      style={{
                        color: 'var(--text-muted, var(--text-secondary))',
                        fontSize: '0.85rem',
                        margin: '0 0 0.875rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        lineHeight: 1.5,
                      }}
                    >
                      {idea.description}
                    </p>
                  )}

                  {/* Funding Progress */}
                  <div style={{ marginBottom: '0.875rem' }}>
                    <div
                      className="progress-bar"
                      style={{
                        width: '100%',
                        height: '6px',
                        background: 'rgba(255,255,255,0.08)',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        marginBottom: '0.4rem',
                      }}
                    >
                      <div
                        className="progress-fill"
                        style={{
                          width: `${progress}%`,
                          height: '100%',
                          background: 'var(--gradient-brand)',
                          borderRadius: '999px',
                          transition: 'width 0.6s ease',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.78rem',
                      }}
                    >
                      <span style={{ color: '#10b981', fontWeight: 600 }}>
                        {formatCurrency(fundingReceived)} raised
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        of {formatCurrency(fundingGoal)}
                      </span>
                    </div>
                  </div>

                  <button
                    className="btn-primary"
                    onClick={() => navigate('/post-idea')}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontSize: '0.875rem',
                      padding: '0.5rem 1rem',
                    }}
                  >
                    <Eye size={15} />
                    {isActive ? 'View Idea' : 'Edit Idea'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @media (min-width: 640px) {
          .ideas-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .ideas-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(124,58,237,0.4); }
          50% { box-shadow: 0 0 40px rgba(124,58,237,0.8); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
