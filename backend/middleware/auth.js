const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

// Middleware to authenticate user
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Invalid or inactive user' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    console.error('Auth middleware error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
};

// Middleware to check if user is admin
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// Middleware to check if user can upload (admin or regular user)
const canUpload = (req, res, next) => {
  if (req.user.role === 'admin' || req.user.role === 'user') {
    return next();
  }
  res.status(403).json({ error: 'Upload access denied' });
};

// Middleware to check if user can delete (admin only)
const canDelete = (req, res, next) => {
  if (req.user.role === 'admin') {
    return next();
  }
  res.status(403).json({ error: 'Delete access denied' });
};

module.exports = {
  authenticateToken,
  requireAdmin,
  canUpload,
  canDelete
};
