const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api';

// Auth API
export const authApi = {
  signUp: async (data: { email: string; password: string; full_name: string; role: string }) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Signup failed');
    return response.json();
  },

  signIn: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Signin failed');
    return response.json();
  },

  getCurrentUser: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to get user');
    return response.json();
  },

  updateProfile: async (token: string, updates: any) => {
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
  getById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`);
    if (!response.ok) throw new Error('Failed to get profile');
    return response.json();
  },

  update: async (id: string, token: string, updates: any) => {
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
  getPosts: async (limit: number = 50) => {
    const response = await fetch(`${API_BASE_URL}/community/posts?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get posts');
    return response.json();
  },

  createPost: async (data: { author_id: string; content: string; media_urls?: string[] }) => {
    const response = await fetch(`${API_BASE_URL}/community/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create post');
    return response.json();
  },

  toggleLike: async (postId: string, userId: string) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to toggle like');
    return response.json();
  },

  getComments: async (postId: string) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`);
    if (!response.ok) throw new Error('Failed to get comments');
    return response.json();
  },

  createComment: async (postId: string, data: { author_id: string; content: string }) => {
    const response = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create comment');
    return response.json();
  },

  deleteComment: async (commentId: string) => {
    const response = await fetch(`${API_BASE_URL}/community/comments/${commentId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete comment');
    return response.json();
  },
};

// Events API
export const eventsApi = {
  getEvents: async (limit: number = 50) => {
    const response = await fetch(`${API_BASE_URL}/events?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get events');
    return response.json();
  },

  createEvent: async (data: { title: string; description: string; date: string; location: string; organizer_id: string }) => {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create event');
    return response.json();
  },

  register: async (eventId: string, userId: string) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to register for event');
    return response.json();
  },

  unregister: async (eventId: string, userId: string) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/register`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    if (!response.ok) throw new Error('Failed to unregister from event');
    return response.json();
  },

  getRegistrations: async (eventId: string) => {
    const response = await fetch(`${API_BASE_URL}/events/${eventId}/registrations`);
    if (!response.ok) throw new Error('Failed to get registrations');
    return response.json();
  },

  getUserRegistrations: async (userId: string) => {
    const response = await fetch(`${API_BASE_URL}/events/user/${userId}/registrations`);
    if (!response.ok) throw new Error('Failed to get user registrations');
    return response.json();
  },
};

// Messages API
export const messagesApi = {
  getConversations: async (userId: string) => {
    const response = await fetch(`${API_BASE_URL}/messages/conversations/${userId}`);
    if (!response.ok) throw new Error('Failed to get conversations');
    return response.json();
  },

  getMessages: async (userId1: string, userId2: string) => {
    const response = await fetch(`${API_BASE_URL}/messages/${userId1}/${userId2}`);
    if (!response.ok) throw new Error('Failed to get messages');
    return response.json();
  },

  createMessage: async (data: { sender_id: string; recipient_id: string; content: string }) => {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create message');
    return response.json();
  },

  markAsRead: async (senderId: string, recipientId: string) => {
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
  getIdeas: async (limit: number = 50) => {
    const response = await fetch(`${API_BASE_URL}/ideas?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get ideas');
    return response.json();
  },

  getIdeaById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`);
    if (!response.ok) throw new Error('Failed to get idea');
    return response.json();
  },

  createIdea: async (data: { title: string; industry: string; funding_goal: number; description: string; entrepreneur_id: string }) => {
    const response = await fetch(`${API_BASE_URL}/ideas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create idea');
    return response.json();
  },

  updateIdea: async (id: string, updates: any) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update idea');
    return response.json();
  },

  deleteIdea: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete idea');
    return response.json();
  },
};

// Products API
export const productsApi = {
  getProducts: async (limit: number = 50) => {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to get products');
    return response.json();
  },

  getProductsByDealer: async (dealerId: string) => {
    const response = await fetch(`${API_BASE_URL}/products/dealer/${dealerId}`);
    if (!response.ok) throw new Error('Failed to get dealer products');
    return response.json();
  },

  getProductById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to get product');
    return response.json();
  },

  createProduct: async (data: { dealer_id: string; name: string; description: string; price: number; moq: number; image_urls: string[] }) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create product');
    return response.json();
  },

  updateProduct: async (id: string, updates: any) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update product');
    return response.json();
  },

  deleteProduct: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete product');
    return response.json();
  },
};

// Connections API
export const connectionsApi = {
  getConnections: async (userId: string) => {
    const response = await fetch(`${API_BASE_URL}/connections/${userId}`);
    if (!response.ok) throw new Error('Failed to get connections');
    return response.json();
  },

  createConnection: async (data: { requester_id: string; recipient_id: string }) => {
    const response = await fetch(`${API_BASE_URL}/connections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create connection');
    return response.json();
  },

  updateStatus: async (id: string, status: 'accepted' | 'rejected') => {
    const response = await fetch(`${API_BASE_URL}/connections/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to update connection status');
    return response.json();
  },

  deleteConnection: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/connections/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete connection');
    return response.json();
  },
};

// Investments API
export const investmentsApi = {
  getInvestmentsByIdea: async (ideaId: string) => {
    const response = await fetch(`${API_BASE_URL}/investments/idea/${ideaId}`);
    if (!response.ok) throw new Error('Failed to get investments');
    return response.json();
  },

  getInvestmentsByInvestor: async (investorId: string) => {
    const response = await fetch(`${API_BASE_URL}/investments/investor/${investorId}`);
    if (!response.ok) throw new Error('Failed to get investments');
    return response.json();
  },

  getInvestmentById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/investments/${id}`);
    if (!response.ok) throw new Error('Failed to get investment');
    return response.json();
  },

  createInvestment: async (data: { idea_id: string; investor_id: string; amount: number }) => {
    const response = await fetch(`${API_BASE_URL}/investments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create investment');
    return response.json();
  },
};
