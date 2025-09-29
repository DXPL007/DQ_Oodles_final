const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../common/middlewares/auth.middleware');
const { role, roles } = require('../../common/middlewares/role.middleware');

// All dashboard routes require authentication
router.use(verifyToken);

// User dashboard routes (accessible by multiple roles)
router.get('/overview', role(roles.ADMIN, roles.USER), (req, res) => {
  // Implement or import controller here
  res.status(501).json({ message: 'Not implemented yet' });
});

// User-specific dashboard routes
router.get('/my-stats', role(roles.USER), (req, res) => {
  // Implement or import controller here
  res.status(501).json({ message: 'Not implemented yet' });
});

// Admin-only dashboard routes
router.get('/user-analytics', role(roles.ADMIN), (req, res) => {
  // Implement or import controller here
  res.status(501).json({ message: 'Not implemented yet' });
});

// Mixed role specification example
router.get('/reports', role('admin', roles.EDITOR), (req, res) => {
  // Both admins and editors can access
  res.status(501).json({ message: 'Not implemented yet' });
});

module.exports = router;