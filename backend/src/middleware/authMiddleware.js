const User = require('../models/User');
const GlobalError = require('../utils/GlobalError');
const { verifyToken } = require('../utils/jwt');

async function authenticate(req, _res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      throw new GlobalError('Authentication token is required.', 401);
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      throw new GlobalError('Authentication token is required.', 401);
    }

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.userId);
    if (!user) {
      throw new GlobalError('Authenticated user no longer exists.', 401);
    }

    req.user = user;
    return next();
  } catch (err) {
    if (err instanceof GlobalError) {
      return next(err);
    }
    return next(new GlobalError('Invalid or expired authentication token.', 401));
  }
}

function authorizeRoles(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new GlobalError('You do not have permission to perform this action.', 403));
    }
    return next();
  };
}

module.exports = {
  authenticate,
  authorizeRoles,
};