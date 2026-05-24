import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Heart, MessageCircle, Send, User } from 'lucide-react';
import { communityApi } from '../lib/api';

export function Community() {
  const { profile } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const { posts } = await communityApi.getPosts(20);
      setPosts(posts);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.trim() || !profile) return;

    setPosting(true);
    try {
      await communityApi.createPost({
        author_id: profile.id,
        content: newPost,
      });

      setNewPost('');
      await loadPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setPosting(false);
    }
  };

  const handleLikePost = async (postId) => {
    if (!profile) return;

    try {
      await communityApi.toggleLike(postId, profile.id);
      await loadPosts();
    } catch (error) {
      console.error('Error toggling like:', error);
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
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Community Feed</h1>
        <p className="mt-1" style={{ color: '#94a3b8' }}>Share updates and connect with the community</p>
      </div>

      {/* New Post Box */}
      <div className="rounded-xl p-6" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)' }}>
        <form onSubmit={handleCreatePost}>
          <div className="flex gap-4">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="w-12 h-12 rounded-full" />
            ) : (
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-brand)' }}>
                <User size={20} className="text-white" />
              </div>
            )}
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share an update, idea, or ask a question..."
                className="input-field resize-none"
                rows={3}
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={!newPost.trim() || posting}
                  className="btn-primary"
                >
                  <Send size={16} />
                  {posting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="rounded-xl p-6" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)' }}>
            <div className="flex items-start gap-4 mb-4">
              {post.author?.avatar_url ? (
                <img src={post.author.avatar_url} alt="" className="w-12 h-12 rounded-full" />
              ) : (
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-brand)' }}>
                  <User size={20} className="text-white" />
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold" style={{ color: '#ffffff' }}>{post.author?.full_name || 'User'}</h3>
                  <span className="badge badge-purple capitalize">
                    {post.author?.role}
                  </span>
                </div>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>

            <p className="mb-4 whitespace-pre-wrap" style={{ color: '#cbd5e1' }}>{post.content}</p>

            <div className="flex items-center gap-6 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <button
                onClick={() => handleLikePost(post.id)}
                className="flex items-center gap-2 transition-colors duration-200"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
              >
                <Heart size={20} />
                <span className="text-sm font-medium">{post.likes_count}</span>
              </button>
              <button
                className="flex items-center gap-2 transition-colors duration-200"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => e.currentTarget.style.color = '#67e8f9'}
                onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
              >
                <MessageCircle size={20} />
                <span className="text-sm font-medium">{post.comments_count}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
