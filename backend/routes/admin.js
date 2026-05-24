const express = require('express');
const { authenticate } = require('../middleware/auth');
const Profile = require('../models/Profile');
const Idea = require('../models/Idea');
const Investment = require('../models/Investment');
const {
  getAdminStats,
  getRecentUsers,
  getRecentIdeas,
  getRecentInvestments,
  getAllProfiles,
  updateProfile,
  deleteIdea,
  deleteProduct,
  deleteCommunityPost,
} = require('../controllers/dbController');

const router = express.Router();

// Admin role check middleware
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Get admin statistics
router.get('/stats', authenticate, requireAdmin, async (req, res) => {
  try {
    const stats = await getAdminStats();
    res.json({ stats });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({ error: error.message || 'Failed to get admin stats' });
  }
});

// Get recent users
router.get('/users/recent', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const users = await getRecentUsers(limit);
    res.json({ users });
  } catch (error) {
    console.error('Get recent users error:', error);
    res.status(500).json({ error: error.message || 'Failed to get recent users' });
  }
});

// Get all profiles
router.get('/users', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const users = await getAllProfiles(limit);
    res.json({ users });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: error.message || 'Failed to get users' });
  }
});

// Get recent ideas
router.get('/ideas/recent', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const ideas = await getRecentIdeas(limit);
    res.json({ ideas });
  } catch (error) {
    console.error('Get recent ideas error:', error);
    res.status(500).json({ error: error.message || 'Failed to get recent ideas' });
  }
});

// Get recent investments
router.get('/investments/recent', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const investments = await getRecentInvestments(limit);
    res.json({ investments });
  } catch (error) {
    console.error('Get recent investments error:', error);
    res.status(500).json({ error: error.message || 'Failed to get recent investments' });
  }
});

// Update user profile (admin action)
router.put('/users/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const updated = await updateProfile(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: updated });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: error.message || 'Failed to update user' });
  }
});

// Delete idea (admin action)
router.delete('/ideas/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const deleted = await deleteIdea(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Idea not found' });
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Delete idea error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete idea' });
  }
});

// Delete product (admin action)
router.delete('/products/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const deleted = await deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete product' });
  }
});

// Verify user (admin action)
router.put('/users/:id/verify', authenticate, requireAdmin, async (req, res) => {
  try {
    const connectDB = require('../config/database');
    await connectDB();
    
    const updated = await updateProfile(req.params.id, {
      verified: true,
      verified_at: new Date(),
      verified_by: req.user.userId,
    });
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: updated });
  } catch (error) {
    console.error('Verify user error:', error);
    res.status(500).json({ error: error.message || 'Failed to verify user' });
  }
});

// Unverify user (admin action)
router.put('/users/:id/unverify', authenticate, requireAdmin, async (req, res) => {
  try {
    const connectDB = require('../config/database');
    await connectDB();
    
    const updated = await updateProfile(req.params.id, {
      verified: false,
      verified_at: null,
      verified_by: null,
    });
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: updated });
  } catch (error) {
    console.error('Unverify user error:', error);
    res.status(500).json({ error: error.message || 'Failed to unverify user' });
  }
});

// Get pending verification users
router.get('/users/pending-verification', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const users = await getAllProfiles(limit, { verified: false, role: { $ne: 'admin' } });
    res.json({ users });
  } catch (error) {
    console.error('Get pending verification users error:', error);
    res.status(500).json({ error: error.message || 'Failed to get pending verification users' });
  }
});

// Verify all existing admin users (one-time migration)
router.post('/migrate-admin-verification', authenticate, requireAdmin, async (req, res) => {
  try {
    const result = await Profile.updateMany(
      { role: 'admin', verified: false },
      { 
        verified: true, 
        verified_at: new Date(),
        verified_by: req.user.userId 
      }
    );
    res.json({ 
      success: true, 
      message: `Updated ${result.modifiedCount} admin users to verified status` 
    });
  } catch (error) {
    console.error('Admin verification migration error:', error);
    res.status(500).json({ error: error.message || 'Failed to migrate admin verification' });
  }
});

// Debug endpoint to check database status
router.get('/debug/database-status', authenticate, requireAdmin, async (req, res) => {
  try {
    const connectDB = require('../config/database');
    await connectDB();
    
    const [profileCount, ideaCount, investmentCount] = await Promise.all([
      Profile.countDocuments(),
      Idea.countDocuments(),
      Investment.countDocuments(),
    ]);
    
    const sampleProfiles = await Profile.find().limit(3).select('full_name email role verified created_at');
    
    res.json({
      success: true,
      counts: {
        profiles: profileCount,
        ideas: ideaCount,
        investments: investmentCount,
      },
      sampleProfiles,
      databaseConnected: true,
    });
  } catch (error) {
    console.error('Database debug error:', error);
    res.status(500).json({ 
      error: error.message, 
      databaseConnected: false 
    });
  }
});

// Delete community post (admin action)
router.delete('/posts/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const deleted = await deleteCommunityPost(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete post' });
  }
});

module.exports = router;
