const jwt = require('jsonwebtoken');

const { User } = require('../../models');

// 🔧 Hardcoded dev token + email (isi file me)
const FORCE_AUTH_ENABLED = true;           // prod me false kar dena
const FORCE_AUTH_MODE    = 'override';     // 'override' | 'fallback'
const FORCE_AUTH_TOKEN   = 'dev-token-12345';
const FORCE_AUTH_EMAIL   = 'dev@test.com';

// Helper: surrounding quotes hatao ("...") -> ...
const stripQuotes = (t = '') => {
  t = String(t).trim();
  return (t.startsWith('"') && t.endsWith('"')) ? t.slice(1, -1) : t;
};

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    let incoming = '';

    if (authHeader.startsWith('Bearer ')) {
      incoming = stripQuotes(authHeader.split(' ')[1] || '');
    }

    // Decide final token (override/fallback)
    let token = incoming;
    if (FORCE_AUTH_ENABLED) {
      if (FORCE_AUTH_MODE === 'override') {
        token = FORCE_AUTH_TOKEN;
        req.headers.authorization = `Bearer ${FORCE_AUTH_TOKEN}`;
      } else if (!incoming) {
        token = FORCE_AUTH_TOKEN;
        req.headers.authorization = `Bearer ${FORCE_AUTH_TOKEN}`;
      }
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'auth.m: No token provided'
      });
    }

    // If using our forced dev token, bypass JWT and attach dev user
    if (token === FORCE_AUTH_TOKEN) {
      let devUser = await User.findOne({
        where: { email: FORCE_AUTH_EMAIL },
        attributes: ['id', 'first_name', 'last_name', 'email', 'role']
      });

      if (!devUser) {
        // fallback mock user
        req.user = {
          id: 999,
          first_name: 'Dev',
          last_name: 'User',
          email: FORCE_AUTH_EMAIL,
          role: 'admin'
        };
        return next();
      }

      req.user = devUser.get({ plain: true });
      return next();
    }

    // 🟢 Normal JWT path
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    const user = await User.findByPk(decoded.userId, {
      attributes: ['id', 'first_name', 'last_name', 'email', 'role'],
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    req.user = user.get({ plain: true });
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Authentication error',
      error: error.message
    });
  }
};

module.exports = { verifyToken };
