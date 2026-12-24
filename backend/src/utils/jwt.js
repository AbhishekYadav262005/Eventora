const jwt = require('jsonwebtoken');
const { getEnvConfig } = require('../config/env');
const GlobalError = require('./GlobalError');

/**
 * Sign a JWT token for an authenticated user.
 */
function signToken(payload) {
  const { jwtSecret, jwtExpiresIn } = getEnvConfig();
  if (!jwtSecret) {
    throw new GlobalError('JWT configuration error.', 500);
  }

  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
}

function verifyToken(token) {
  const { jwtSecret } = getEnvConfig();
  if (!jwtSecret) {
    throw new GlobalError('JWT configuration error.', 500);
  }

  return jwt.verify(token, jwtSecret);
}

module.exports = {
  signToken,
  verifyToken,
};