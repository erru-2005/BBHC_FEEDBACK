const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

function signToken(subject, expiresIn = '7d', extra = {}) {
  return jwt.sign({ ...extra }, jwtSecret, { subject: String(subject), expiresIn });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = { signToken, verifyToken };


