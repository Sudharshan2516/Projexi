const connectDB = require('../config/database');
const Profile = require('../models/Profile');
const CommunityPost = require('../models/CommunityPost');
const PostComment = require('../models/PostComment');
const PostLike = require('../models/PostLike');
const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const EntrepreneurProfile = require('../models/EntrepreneurProfile');
const InvestorProfile = require('../models/InvestorProfile');
const DealerProfile = require('../models/DealerProfile');
const Message = require('../models/Message');
const Idea = require('../models/Idea');
const Product = require('../models/Product');
const Connection = require('../models/Connection');
const Investment = require('../models/Investment');
const Notification = require('../models/Notification');
const { hashPassword, verifyPassword, generateToken, verifyToken, getToken, removeToken } = require('../middleware/auth');

// Initialize database connection
async function initDB() {
  await connectDB();
}

// Profile operations
async function createProfile(data) {
  await initDB();
  
  // Check if user with same email already exists
  const { email, role } = data;
  const existingUser = await Profile.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    if (existingUser.role === data.role) {
      throw new Error('User with this email and role already exists');
    } else {
      throw new Error('User with this email already exists with a different role');
    }
  }
  
  const hashedPassword = await hashPassword(data.password);
  const profile = new Profile({
    ...data,
    password: hashedPassword,
    // Auto-verify admin users
    verified: role === 'admin' ? true : false,
    verified_at: role === 'admin' ? new Date() : null,
  });
  return profile.save();
}

async function getProfileById(id) {
  await initDB();
  return Profile.findById(id);
}

async function getProfileByEmail(email) {
  await initDB();
  return Profile.findOne({ email: email.toLowerCase() });
}

async function updateProfile(id, updates) {
  await initDB();
  return Profile.findByIdAndUpdate(id, updates, { new: true });
}

async function authenticateUser(email, password) {
  await initDB();
  const profile = await getProfileByEmail(email);
  
  if (!profile) {
    return null;
  }

  const isValid = await verifyPassword(password, profile.password);
  if (!isValid) {
    return null;
  }

  // Use MongoDB _id directly for JWT token
  const token = generateToken({
    userId: profile._id.toString(),
    email: profile.email,
    role: profile.role,
  });

  console.log('Generated token for user:', profile.email, 'with userId:', profile._id.toString());

  return { profile, token };
}

async function getCurrentUser() {
  const token = getToken();
  if (!token) return null;

  try {
    const payload = verifyToken(token);
    if (!payload) return null;

    return getProfileById(payload.userId);
  } catch (error) {
    return null;
  }
}

// Community Posts operations
async function createCommunityPost(data) {
  await initDB();
  const post = new CommunityPost(data);
  return post.save();
}

async function getCommunityPosts(limit = 50) {
  await initDB();
  return CommunityPost.find()
    .sort({ created_at: -1 })
    .limit(limit)
    .populate('author_id', 'email full_name avatar_url role');
}

async function getCommunityPostById(id) {
  await initDB();
  return CommunityPost.findById(id).populate('author_id', 'email full_name avatar_url role');
}

async function updateCommunityPost(id, updates) {
  await initDB();
  return CommunityPost.findByIdAndUpdate(id, updates, { new: true });
}

async function deleteCommunityPost(id) {
  await initDB();
  return CommunityPost.findByIdAndDelete(id);
}

// Post Comments operations
async function createPostComment(data) {
  await initDB();
  const comment = new PostComment(data);
  const saved = await comment.save();
  
  // Increment comments count on post
  await CommunityPost.findByIdAndUpdate(data.post_id, { $inc: { comments_count: 1 } });
  
  return saved;
}

async function getPostComments(postId) {
  await initDB();
  return PostComment.find({ post_id: postId })
    .sort({ created_at: -1 })
    .populate('author_id', 'email full_name avatar_url role');
}

async function deletePostComment(id) {
  await initDB();
  const comment = await PostComment.findById(id);
  if (comment) {
    await CommunityPost.findByIdAndUpdate(comment.post_id, { $inc: { comments_count: -1 } });
  }
  return PostComment.findByIdAndDelete(id);
}

// Post Likes operations
async function togglePostLike(postId, userId) {
  await initDB();
  const existingLike = await PostLike.findOne({ post_id: postId, user_id: userId });
  
  if (existingLike) {
    await PostLike.deleteOne({ post_id: postId, user_id: userId });
    await CommunityPost.findByIdAndUpdate(postId, { $inc: { likes_count: -1 } });
    return { liked: false };
  } else {
    const like = new PostLike({ post_id: postId, user_id: userId });
    await like.save();
    await CommunityPost.findByIdAndUpdate(postId, { $inc: { likes_count: 1 } });
    return { liked: true };
  }
}

async function getPostLikes(postId) {
  await initDB();
  return PostLike.find({ post_id: postId }).populate('user_id', 'email full_name avatar_url');
}

async function hasUserLikedPost(postId, userId) {
  await initDB();
  const like = await PostLike.findOne({ post_id: postId, user_id: userId });
  return !!like;
}

// Events operations
async function createEvent(data) {
  await initDB();
  const event = new Event(data);
  return event.save();
}

async function getEvents(limit = 50) {
  await initDB();
  return Event.find()
    .sort({ date: 1 })
    .limit(limit)
    .populate('organizer_id', 'email full_name avatar_url role');
}

async function getEventById(id) {
  await initDB();
  return Event.findById(id).populate('organizer_id', 'email full_name avatar_url role');
}

async function updateEvent(id, updates) {
  await initDB();
  return Event.findByIdAndUpdate(id, updates, { new: true });
}

async function deleteEvent(id) {
  await initDB();
  return Event.findByIdAndDelete(id);
}

// Event Registrations operations
async function registerForEvent(eventId, userId) {
  await initDB();
  const registration = new EventRegistration({ event_id: eventId, user_id: userId });
  return registration.save();
}

async function unregisterFromEvent(eventId, userId) {
  await initDB();
  return EventRegistration.deleteOne({ event_id: eventId, user_id: userId });
}

async function getEventRegistrations(eventId) {
  await initDB();
  return EventRegistration.find({ event_id: eventId }).populate('user_id', 'email full_name avatar_url');
}

async function getUserRegistrations(userId) {
  await initDB();
  return EventRegistration.find({ user_id: userId }).populate('event_id');
}

async function hasUserRegisteredForEvent(eventId, userId) {
  await initDB();
  const registration = await EventRegistration.findOne({ event_id: eventId, user_id: userId });
  return !!registration;
}

// Role-specific profile operations
async function createEntrepreneurProfile(userId) {
  await initDB();
  const profile = new EntrepreneurProfile({ user_id: userId });
  return profile.save();
}

async function createInvestorProfile(userId) {
  await initDB();
  const profile = new InvestorProfile({ user_id: userId });
  return profile.save();
}

async function createDealerProfile(userId) {
  await initDB();
  const profile = new DealerProfile({ user_id: userId });
  return profile.save();
}

async function getEntrepreneurProfile(userId) {
  await initDB();
  return EntrepreneurProfile.findOne({ user_id: userId });
}

async function getInvestorProfile(userId) {
  await initDB();
  return InvestorProfile.findOne({ user_id: userId });
}

async function getDealerProfile(userId) {
  await initDB();
  return DealerProfile.findOne({ user_id: userId });
}

// Messages operations
async function createMessage(data) {
  await initDB();
  const message = new Message(data);
  return message.save();
}

async function getMessages(userId1, userId2) {
  await initDB();
  return Message.find({
    $or: [
      { sender_id: userId1, recipient_id: userId2 },
      { sender_id: userId2, recipient_id: userId1 },
    ],
  }).sort({ created_at: 1 });
}

async function getUserConversations(userId) {
  await initDB();
  const messages = await Message.find({
    $or: [{ sender_id: userId }, { recipient_id: userId }],
  })
    .sort({ created_at: -1 })
    .populate('sender_id', 'full_name avatar_url')
    .populate('recipient_id', 'full_name avatar_url');

  return messages;
}

async function markMessagesAsRead(senderId, recipientId) {
  await initDB();
  return Message.updateMany(
    { sender_id: senderId, recipient_id: recipientId, read: false },
    { read: true }
  );
}

// Ideas operations
async function createIdea(data) {
  await initDB();
  const idea = new Idea({
    ...data,
    funding_received: 0,
    status: 'active',
  });
  return idea.save();
}

async function getIdeas(limit = 50) {
  await initDB();
  return Idea.find()
    .sort({ created_at: -1 })
    .limit(limit);
}

async function getIdeasByEntrepreneur(entrepreneurId, limit = 50) {
  await initDB();
  return Idea.find({ entrepreneur_id: entrepreneurId })
    .sort({ created_at: -1 })
    .limit(limit);
}

async function getIdeaById(id) {
  await initDB();
  return Idea.findById(id).populate('entrepreneur_id', 'full_name avatar_url role');
}

async function updateIdea(id, updates) {
  await initDB();
  return Idea.findByIdAndUpdate(id, updates, { new: true });
}

async function deleteIdea(id) {
  await initDB();
  return Idea.findByIdAndDelete(id);
}

// Products operations
async function createProduct(data) {
  await initDB();
  const product = new Product(data);
  return product.save();
}

async function getProducts(limit = 50) {
  await initDB();
  return Product.find()
    .sort({ created_at: -1 })
    .limit(limit)
    .populate('dealer_id', 'full_name avatar_url role');
}

async function getProductsByDealer(dealerId) {
  await initDB();
  return Product.find({ dealer_id: dealerId }).sort({ created_at: -1 });
}

async function getProductById(id) {
  await initDB();
  return Product.findById(id).populate('dealer_id', 'full_name avatar_url role');
}

async function updateProduct(id, updates) {
  await initDB();
  return Product.findByIdAndUpdate(id, updates, { new: true });
}

async function deleteProduct(id) {
  await initDB();
  return Product.findByIdAndDelete(id);
}

// Connections operations
async function createConnection(data) {
  await initDB();
  const connection = new Connection({
    ...data,
    status: 'pending',
  });
  return connection.save();
}

async function getConnections(userId) {
  await initDB();
  return Connection.find({
    $or: [{ requester_id: userId }, { recipient_id: userId }],
  }).sort({ created_at: -1 });
}

async function updateConnectionStatus(id, status) {
  await initDB();
  return Connection.findByIdAndUpdate(id, { status }, { new: true });
}

async function deleteConnection(id) {
  await initDB();
  return Connection.findByIdAndDelete(id);
}

// Investments operations
async function createInvestment(data) {
  await initDB();
  const investment = new Investment(data);
  const saved = await investment.save();
  
  // Update idea funding_received
  await Idea.findByIdAndUpdate(data.idea_id, {
    $inc: { funding_received: data.amount }
  });
  
  // Get idea details for notification
  const idea = await Idea.findById(data.idea_id);
  
  // Create notification for entrepreneur
  if (idea && idea.entrepreneur_id) {
    await createNotification({
      recipient_id: idea.entrepreneur_id,
      sender_id: data.investor_id,
      type: 'investment',
      title: 'New Investment Received!',
      message: `You received an investment of $${data.amount.toLocaleString()} for your idea "${idea.title}"`,
      link: `/ideas/${data.idea_id}`,
      metadata: {
        investment_id: saved._id.toString(),
        idea_id: data.idea_id,
        amount: data.amount,
      },
    });
  }
  
  return saved;
}

async function getInvestmentsByIdea(ideaId) {
  await initDB();
  return Investment.find({ idea_id: ideaId })
    .sort({ created_at: -1 })
    .populate('investor_id', 'full_name avatar_url role');
}

async function getInvestmentsByInvestor(investorId) {
  await initDB();
  return Investment.find({ investor_id: investorId })
    .sort({ created_at: -1 })
    .populate('idea_id');
}

async function getInvestmentById(id) {
  await initDB();
  return Investment.findById(id).populate('investor_id').populate('idea_id');
}

// Notifications operations
async function createNotification(data) {
  await initDB();
  const notification = new Notification(data);
  return notification.save();
}

async function getNotifications(userId, limit = 50) {
  await initDB();
  return Notification.find({ recipient_id: userId })
    .sort({ created_at: -1 })
    .limit(limit)
    .populate('sender_id', 'full_name avatar_url role');
}

async function getUnreadCount(userId) {
  await initDB();
  return Notification.countDocuments({ recipient_id: userId, read: false });
}

async function markNotificationAsRead(id) {
  await initDB();
  return Notification.findByIdAndUpdate(id, { read: true }, { new: true });
}

async function markAllNotificationsAsRead(userId) {
  await initDB();
  return Notification.updateMany(
    { recipient_id: userId, read: false },
    { read: true }
  );
}

async function deleteNotification(id) {
  await initDB();
  return Notification.findByIdAndDelete(id);
}

// Admin operations
async function getAdminStats() {
  await initDB();
  
  const [
    totalUsers,
    entrepreneurs,
    investors,
    dealers,
    totalIdeas,
    totalProducts,
    totalInvestments,
    totalMessages,
    totalEvents,
    communityPosts,
    activeIdeas,
    fundedIdeas,
    verifiedUsers,
    pendingVerification,
  ] = await Promise.all([
    Profile.countDocuments(),
    Profile.countDocuments({ role: 'entrepreneur' }),
    Profile.countDocuments({ role: 'investor' }),
    Profile.countDocuments({ role: 'dealer' }),
    Idea.countDocuments(),
    Product.countDocuments(),
    Investment.countDocuments(),
    Message.countDocuments(),
    Event.countDocuments(),
    CommunityPost.countDocuments(),
    Idea.countDocuments({ status: 'active' }),
    Idea.countDocuments({ status: 'funded' }),
    Profile.countDocuments({ verified: true }),
    Profile.countDocuments({ verified: false, role: { $ne: 'admin' } }), // Exclude admin from pending
  ]);
  
  // Calculate total investment amount
  const investmentAgg = await Investment.aggregate([
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  const totalInvestmentAmount = investmentAgg.length > 0 ? investmentAgg[0].total : 0;
  
  return {
    totalUsers,
    entrepreneurs,
    investors,
    dealers,
    totalIdeas,
    totalProducts,
    totalInvestments,
    totalInvestmentAmount,
    totalMessages,
    totalEvents,
    communityPosts,
    activeIdeas,
    fundedIdeas,
    verifiedUsers,
    pendingVerification,
  };
}

async function getRecentUsers(limit = 10) {
  await initDB();
  return Profile.find()
    .sort({ created_at: -1 })
    .limit(limit)
    .select('full_name email role created_at');
}

async function getRecentIdeas(limit = 10) {
  await initDB();
  return Idea.find()
    .sort({ created_at: -1 })
    .limit(limit)
    .populate('entrepreneur_id', 'full_name email');
}

async function getRecentInvestments(limit = 10) {
  await initDB();
  return Investment.find()
    .sort({ created_at: -1 })
    .limit(limit)
    .populate('investor_id', 'full_name email')
    .populate('idea_id', 'title');
}

async function getAllProfiles(limit = 100, filter = {}) {
  await initDB();
  return Profile.find(filter)
    .sort({ created_at: -1 })
    .limit(limit)
    .select('-password');
}

module.exports = {
  initDB,
  createProfile,
  getProfileById,
  getProfileByEmail,
  updateProfile,
  authenticateUser,
  getCurrentUser,
  createCommunityPost,
  getCommunityPosts,
  getCommunityPostById,
  updateCommunityPost,
  deleteCommunityPost,
  createPostComment,
  getPostComments,
  deletePostComment,
  togglePostLike,
  getPostLikes,
  hasUserLikedPost,
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  registerForEvent,
  unregisterFromEvent,
  getEventRegistrations,
  getUserRegistrations,
  hasUserRegisteredForEvent,
  createEntrepreneurProfile,
  createInvestorProfile,
  createDealerProfile,
  getEntrepreneurProfile,
  getInvestorProfile,
  getDealerProfile,
  createMessage,
  getMessages,
  getUserConversations,
  markMessagesAsRead,
  createIdea,
  getIdeas,
  getIdeasByEntrepreneur,
  getIdeaById,
  updateIdea,
  deleteIdea,
  createProduct,
  getProducts,
  getProductsByDealer,
  getProductById,
  updateProduct,
  deleteProduct,
  createConnection,
  getConnections,
  updateConnectionStatus,
  deleteConnection,
  createInvestment,
  getInvestmentsByIdea,
  getInvestmentsByInvestor,
  getInvestmentById,
  createNotification,
  getNotifications,
  getUnreadCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  getAdminStats,
  getRecentUsers,
  getRecentIdeas,
  getRecentInvestments,
  getAllProfiles,
  removeToken,
};
