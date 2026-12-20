const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { validateRegistration, validateLogin } = require('../utils/validation');

function createToken(user) {
  return jwt.sign(
    { role: user.role },
    process.env.JWT_SECRET,
    {
      subject: user._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );
}

function publicUser(user) {
  return {
    id: user._id,
    organizationName: user.organizationName,
    contactName: user.contactName,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: user.role,
    createdAt: user.createdAt
  };
}

const register = asyncHandler(async (req, res) => {
  const { data, errors } = validateRegistration(req.body);
  if (errors.length) throw new AppError(errors.join(' '), 400, 'VALIDATION_ERROR');

  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) throw new AppError('An account with this email already exists.', 409, 'EMAIL_EXISTS');

  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await User.create({
    organizationName: data.organizationName,
    contactName: data.contactName,
    email: data.email,
    phone: data.phone,
    address: data.address,
    passwordHash
  });

  res.status(201).json({
    success: true,
    data: {
      user: publicUser(user),
      token: createToken(user)
    }
  });
});

const login = asyncHandler(async (req, res) => {
  const { data, errors } = validateLogin(req.body);
  if (errors.length) throw new AppError(errors.join(' '), 400, 'VALIDATION_ERROR');

  const user = await User.findOne({ email: data.email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw new AppError('Email or password is incorrect.', 401, 'INVALID_CREDENTIALS');
  }

  res.json({
    success: true,
    data: {
      user: publicUser(user),
      token: createToken(user)
    }
  });
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) throw new AppError('Account not found.', 404, 'USER_NOT_FOUND');
  res.json({ success: true, data: { user: publicUser(user) } });
});

module.exports = { register, login, getCurrentUser };
