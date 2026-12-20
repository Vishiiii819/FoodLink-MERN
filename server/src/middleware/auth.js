const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

function requireAuth(req, res, next) {
  const authorization = req.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new AppError('Authentication is required.', 401, 'UNAUTHORIZED'));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      userId: payload.sub,
      role: payload.role
    };
    return next();
  } catch (error) {
    return next(new AppError('Your session is invalid or has expired. Please sign in again.', 401, 'INVALID_TOKEN'));
  }
}

function requireNgo(req, res, next) {
  if (!req.user || req.user.role !== 'NGO') {
    return next(new AppError('This action is available to registered NGOs.', 403, 'FORBIDDEN'));
  }
  return next();
}

module.exports = { requireAuth, requireNgo };
