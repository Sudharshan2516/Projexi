const express = require('express');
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

// Get admin statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await getAdminStats();
    res.json({ stats });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({ error: error.message || 'Failed to get admin stats' });
  }
});

// Get recent users
router.get('/users/recent', async (req, res) => {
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
router.get('/users', async (req, res) => {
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
router.get('/ideas/recent', async (req, res) => {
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
router.get('/investments/recent', async (req, res) => {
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
router.put('/users/:id', async (req, res) => {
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
router.delete('/ideas/:id', async (req, res) => {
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
router.delete('/products/:id', async (req, res) => {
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

// Delete community post (admin action)
router.delete('/posts/:id', async (req, res) => {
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
