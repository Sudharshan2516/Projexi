const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const SALT_ROUNDS = 10;

async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('Token verified successfully, decoded payload:', decoded);
    return decoded;
  } catch (error) {
    console.log('Token verification failed:', error.message);
    return null;
  }
}

// Authentication middleware for Express routes
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    console.log('No authorization header provided');
    return res.status(401).json({ error: 'No authorization header provided' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;
  
  console.log('Attempting to verify token...');
  const decoded = verifyToken(token);
  
  if (!decoded) {
    console.log('Invalid token');
    return res.status(401).json({ error: 'Invalid token' });
  }

  req.user = decoded;
  console.log('User authenticated successfully:', decoded.email);
  next();
}

// Note: localStorage is not available in Node.js backend
// These functions are kept for compatibility but should not be used in backend
function setToken(token) {
  // Not used in backend
}

function getToken() {
  // Not used in backend
  return null;
}

function removeToken() {
  // Not used in backend
}

module.exports = {
  hashPassword,
  verifyPassword,
  generateToken,
  verifyToken,
  authenticate,
  setToken,
  getToken,
  removeToken,
};
