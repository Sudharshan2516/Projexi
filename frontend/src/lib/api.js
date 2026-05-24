const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Auth API
export const authApi = {
  signUp: async (data) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Signup failed');
    return response.json();
  },

  signIn: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Signin failed');
    return response.json();
  },

  getCurrentUser: async (token) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get user');
    return response.json();
  },

  updateProfile: async (token, updates) => {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update profile');
    return response.json();
  },
};

// Profile API
export const profileApi = {
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`);
    if (!response.ok) throw new Error('Failed to get profile');
    return response.json();
  },

  update: async (id, token, updates) => {
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update profile');
    return response.json();
  },
};

// Community API
export const communityApi = {
  getPosts: async (limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/community/posts?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get posts');
    return response.json();
  },

  createPost: async (data) => {
    const response = await fetch(`${API_BASE_URL}/community/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create post');
    return response.json();
  },

  toggleLike: async (postId, userId) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to toggle like');
    return response.json();
  },

  getComments: async (postId) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`);
    if (!response.ok) throw new Error('Failed to get comments');
    return response.json();
  },

  createComment: async (postId, data) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create comment');
    return response.json();
  },

  deleteComment: async (commentId) => {
    const response = await fetch(`${API_BASE_URL}/community/comments/${commentId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete comment');
    return response.json();
  },
};

// Events API
export const eventsApi = {
  getEvents: async (limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/events?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get events');
    return response.json();
  },

  createEvent: async (data) => {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create event');
    return response.json();
  },

  register: async (eventId, userId) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to register for event');
    return response.json();
  },

  unregister: async (eventId, userId) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/register`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to unregister from event');
    return response.json();
  },

  getRegistrations: async (eventId) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/registrations`);
    if (!response.ok) throw new Error('Failed to get registrations');
    return response.json();
  },

  getUserRegistrations: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/events/user/${userId}/registrations`);
    if (!response.ok) throw new Error('Failed to get user registrations');
    return response.json();
  },
};

// Messages API
export const messagesApi = {
  getConversations: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/messages/conversations/${userId}`);
    if (!response.ok) throw new Error('Failed to get conversations');
    return response.json();
  },

  getMessages: async (userId1, userId2) => {
    const response = await fetch(`${API_BASE_URL}/messages/${userId1}/${userId2}`);
    if (!response.ok) throw new Error('Failed to get messages');
    return response.json();
  },

  createMessage: async (data) => {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create message');
    return response.json();
  },

  markAsRead: async (senderId, recipientId) => {
    const response = await fetch(`${API_BASE_URL}/messages/mark-read`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ senderId, recipientId }),
    });
    if (!response.ok) throw new Error('Failed to mark messages as read');
    return response.json();
  },
};

// Ideas API
export const ideasApi = {
  getIdeasByEntrepreneur: async (entrepreneurId, limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/ideas?entrepreneur_id=${entrepreneurId}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get ideas');
    return response.json();
  },

  getIdeas: async (limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/ideas?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get ideas');
    return response.json();
  },

  getIdeaById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`);
    if (!response.ok) throw new Error('Failed to get idea');
    return response.json();
  },

  createIdea: async (data) => {
    const response = await fetch(`${API_BASE_URL}/ideas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create idea');
    return response.json();
  },

  updateIdea: async (id, updates) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update idea');
    return response.json();
  },

  deleteIdea: async (id) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete idea');
    return response.json();
  },
};

// Products API
export const productsApi = {
  getProducts: async (limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get products');
    return response.json();
  },

  getProductsByDealer: async (dealerId) => {
    const response = await fetch(`${API_BASE_URL}/products/dealer/${dealerId}`);
    if (!response.ok) throw new Error('Failed to get dealer products');
    return response.json();
  },

  getProductById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to get product');
    return response.json();
  },

  createProduct: async (data) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create product');
    return response.json();
  },

  updateProduct: async (id, updates) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update product');
    return response.json();
  },

  deleteProduct: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete product');
    return response.json();
  },
};

// Connections API
export const connectionsApi = {
  getConnections: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/connections/${userId}`);
    if (!response.ok) throw new Error('Failed to get connections');
    return response.json();
  },

  createConnection: async (data) => {
    const response = await fetch(`${API_BASE_URL}/connections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create connection');
    return response.json();
  },

  updateStatus: async (id, status) => {
    const response = await fetch(`${API_BASE_URL}/connections/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to update connection status');
    return response.json();
  },

  deleteConnection: async (id) => {
    const response = await fetch(`${API_BASE_URL}/connections/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete connection');
    return response.json();
  },
};

// Investments API
export const investmentsApi = {
  getInvestmentsByIdea: async (ideaId) => {
    const response = await fetch(`${API_BASE_URL}/investments/idea/${ideaId}`);
    if (!response.ok) throw new Error('Failed to get investments');
    return response.json();
  },

  getInvestmentsByInvestor: async (investorId) => {
    const response = await fetch(`${API_BASE_URL}/investments/investor/${investorId}`);
    if (!response.ok) throw new Error('Failed to get investments');
    return response.json();
  },

  getInvestmentById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/investments/${id}`);
    if (!response.ok) throw new Error('Failed to get investment');
    return response.json();
  },

  createInvestment: async (data) => {
    const response = await fetch(`${API_BASE_URL}/investments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create investment');
    return response.json();
  },
};

// Notifications API
export const notificationsApi = {
  getNotifications: async (userId, limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/notifications/user/${userId}?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get notifications');
    return response.json();
  },

  getUnreadCount: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/notifications/user/${userId}/unread-count`);
    if (!response.ok) throw new Error('Failed to get unread count');
    return response.json();
  },

  markAsRead: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to mark notification as read');
    return response.json();
  },

  markAllAsRead: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/notifications/user/${userId}/read-all`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to mark all notifications as read');
    return response.json();
  },

  deleteNotification: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notifications/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete notification');
    return response.json();
  },
};

// Admin API
export const adminApi = {
  getStats: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get admin stats');
    return response.json();
  },

  getRecentUsers: async (token, limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/recent?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get recent users');
    return response.json();
  },

  getAllUsers: async (token, limit = 100) => {
    const response = await fetch(`${API_BASE_URL}/admin/users?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get all users');
    return response.json();
  },

  getRecentIdeas: async (token, limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/admin/ideas/recent?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get recent ideas');
    return response.json();
  },

  getRecentInvestments: async (token, limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/admin/investments/recent?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get recent investments');
    return response.json();
  },

  updateUser: async (token, id, updates) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update user');
    return response.json();
  },

  deleteIdea: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/admin/ideas/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to delete idea');
    return response.json();
  },

  deleteProduct: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to delete product');
    return response.json();
  },

  deletePost: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/admin/posts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to delete post');
    return response.json();
  },

  verifyUser: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${id}/verify`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to verify user');
    return response.json();
  },

  unverifyUser: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${id}/unverify`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to unverify user');
    return response.json();
  },

  getPendingVerificationUsers: async (token, limit = 50) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/pending-verification?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get pending verification users');
    return response.json();
  },

  migrateAdminVerification: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/migrate-admin-verification`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to migrate admin verification');
    return response.json();
  },

  debugDatabaseStatus: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/debug/database-status`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get database status');
    return response.json();
  },
};
