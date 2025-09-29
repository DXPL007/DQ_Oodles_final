// Define available roles
const roles = {
  ADMIN: 'admin',
  USER: 'user',
  EDITOR: 'editor',
  VIEWER: 'viewer'
  // Add more roles as needed
};

/**
 * Middleware to check if user has any of the required roles
 * Accepts multiple roles as arguments
 * Usage examples:
 *   role(roles.ADMIN)
 *   role('admin', 'editor')
 *   role(roles.ADMIN, roles.EDITOR)
 *   role(...[roles.ADMIN, roles.USER])
 */
const role = (...requiredRoles) => {
  return (req, res, next) => {
    try {
      // User must be attached by auth middleware
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }

      // Flatten array in case roles are passed as an array
      const flattenedRoles = requiredRoles.flat();
      
      // Check if user role is in the allowed roles list
      if (flattenedRoles.includes(req.user.role)) {
        return next();
      }

      return res.status(403).json({
        success: false,
        message: 'Access forbidden: insufficient permissions'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Authorization error',
        error: error.message
      });
    }
  };
};

// Convenience middleware for common cases
const adminOnly = role(roles.ADMIN);
const userOnly = role(roles.USER);
const adminOrUser = role(roles.ADMIN, roles.USER);

module.exports = {
  role,
  roles,
  adminOnly,
  userOnly,
  adminOrUser
};