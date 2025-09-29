const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../common/middlewares/auth.middleware');
const { role, roles } = require('../../common/middlewares/role.middleware');
const AuthService = require("./auth.service.js")

// Public routes (no authentication required)
// Login, register, forgot password, etc.
router.post('/login', AuthService.login);

router.post('/register', (req, res) => {
  // Implement or import controller here
  res.status(501).json({ message: 'Not implemented yet' });
});

router.post('/forgot-password', (req, res) => {
  // Implement or import controller here
  res.status(501).json({ message: 'Not implemented yet' });
});

// Private routes (authentication required)
router.get('/me', verifyToken, AuthService.me);

// Admin-only routes (using role constants)
router.get('/users', verifyToken, role(roles.ADMIN), (req, res) => {
  // Only admins can access this
  res.status(501).json({ message: 'Not implemented yet' });
});

// Multiple roles allowed (using string directly)
router.get('/user-profile/:id', verifyToken, role('admin', 'editor'), (req, res) => {
  // Both admins and editors can access this
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;