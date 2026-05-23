const express = require('express');
const { getProfileById, updateProfile: updateProfileDB } = require('../controllers/dbController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Get profile by ID
router.get('/:id', async (req, res) => {
  try {
    const profile = await getProfileById(req.params.id);
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({ profile });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: error.message || 'Failed to get profile' });
  }
});

// Update profile
router.put('/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const updated = await updateProfileDB(req.params.id, req.body);
    
    if (!updated) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({ profile: updated });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: error.message || 'Failed to update profile' });
  }
});

module.exports = router;
