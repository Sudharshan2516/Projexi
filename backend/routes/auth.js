const express = require('express');
const { createProfile, authenticateUser, getProfileById, updateProfile: updateProfileDB } = require('../controllers/dbController');
const { generateToken, authenticate } = require('../middleware/auth');

const router = express.Router();

// Sign up
router.post('/signup', async (req, res) => {
  try {
    const { email, password, full_name, role } = req.body;
    
    if (!email || !password || !full_name || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const profile = await createProfile({ email, password, full_name, role });
    // Use MongoDB _id directly for JWT token
    const token = generateToken({
      userId: profile._id.toString(),
      email: profile.email,
      role: profile.role,
    });

    console.log('Signup successful for user:', email, 'with userId:', profile._id.toString());

    res.status(201).json({ profile, token });
  } catch (error) {
    console.error('Signup error:', error);
    if (error.message === 'User with this email already exists with a different role') {
      return res.status(409).json({ error: error.message });
    } else if (error.message === 'User with this email and role already exists') {
      return res.status(409).json({ error: error.message });
    }
    res.status(500).json({ error: error.message || 'Signup failed' });
  }
});

// Sign in
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing email or password' });
    }

    const result = await authenticateUser(email, password);
    if (!result) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json(result);
  } catch (error) {
    console.error('Signin error:', error);
    res.status(500).json({ error: error.message || 'Signin failed' });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    console.log('Fetching user with userId:', req.user.userId);
    const user = await getProfileById(req.user.userId);
    
    if (!user) {
      console.log('User not found with userId:', req.user.userId);
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('User found successfully:', user.email);
    res.json({ user });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: error.message || 'Failed to get user' });
  }
});

// Update profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const updates = req.body;
    const updated = await updateProfileDB(req.user.userId, updates);
    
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
