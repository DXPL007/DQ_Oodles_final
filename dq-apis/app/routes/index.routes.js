const express = require('express');
const router = express.Router();

// Import routes from different apps
const authRoutes = require('../apps/auth/auth.routes');
const builderRoutes = require('../apps/builder/builder.routes');
const userDashboardRoutes = require('../apps/userDashboard/userDashboard.routes');

// Configure routes
module.exports = (app) => {
  // Define API prefix
  const API_PREFIX = '/api';
  
  // Auth routes (typically includes public routes like login, register)
  app.use(`${API_PREFIX}/auth`, authRoutes);
  
  // Builder routes (typically private, role-based)
  app.use(`${API_PREFIX}/builder`, builderRoutes);
  
  // User dashboard routes (typically private, role-based)
  app.use(`${API_PREFIX}/user-dashboard`, userDashboardRoutes);
  
  // Health check route
  app.get(`${API_PREFIX}/health`, (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is running' });
  });
  
  return router;
};
