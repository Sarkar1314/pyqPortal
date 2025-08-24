const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Public routes (no authentication required)
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes (authentication required)
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, authController.updateProfile);
router.put('/change-password', authenticateToken, authController.changePassword);

// Admin only routes
router.get('/users', authenticateToken, requireAdmin, authController.getAllUsers);
router.put('/users/:userId/role', authenticateToken, requireAdmin, authController.updateUserRole);

module.exports = router;
