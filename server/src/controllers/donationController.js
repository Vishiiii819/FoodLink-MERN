const mongoose = require('mongoose');
const Donation = require('../models/Donation');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { validateDonation, escapeRegex, FOOD_CATEGORIES } = require('../utils/validation');
const { sendClaimNotification } = require('../services/emailService');

function parsePagination(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(query.limit, 10) || 12));
  return { page, limit, skip: (page - 1) * limit };
}

const createDonation = asyncHandler(async (req, res) => {
  const { data, errors } = validateDonation(req.body);
  if (errors.length) throw new AppError(errors.join(' '), 400, 'VALIDATION_ERROR');

  const donation = await Donation.create(data);
  res.status(201).json({
    success: true,
    message: 'Your food donation has been listed.',
    data: { donation }
  });
});

const listAvailableDonations = asyncHandler(async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query);
  const filter = { status: 'AVAILABLE' };

  if (req.query.category) {
    if (typeof req.query.category !== 'string' || !FOOD_CATEGORIES.includes(req.query.category)) {
      throw new AppError('Select a valid food category.', 400, 'VALIDATION_ERROR');
    }
    filter.category = req.query.category;
  }
  if (req.query.search) {
    const searchText = typeof req.query.search === 'string' ? req.query.search.slice(0, 80) : '';
    const search = new RegExp(escapeRegex(searchText), 'i');
    filter.$or = [
      { foodName: search },
      { pickupAddress: search },
      { category: search }
    ];
  }

  const [donations, total] = await Promise.all([
    Donation.find(filter)
      .select('-donorEmail -donorPhone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Donation.countDocuments(filter)
  ]);

  res.json({
    success: true,
    data: {
      donations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  });
});

const listMyDonations = asyncHandler(async (req, res) => {
  const filter = { claimedBy: req.user.userId };
  if (['CLAIMED', 'COMPLETED'].includes(req.query.status)) filter.status = req.query.status;

  const donations = await Donation.find(filter).sort({ updatedAt: -1 });
  res.json({ success: true, data: { donations } });
});

const getDonationStats = asyncHandler(async (req, res) => {
  const [available, myClaimed, myCompleted, total] = await Promise.all([
    Donation.countDocuments({ status: 'AVAILABLE' }),
    Donation.countDocuments({ status: 'CLAIMED', claimedBy: req.user.userId }),
    Donation.countDocuments({ status: 'COMPLETED', claimedBy: req.user.userId }),
    Donation.countDocuments()
  ]);

  res.json({
    success: true,
    data: {
      available,
      myClaimed,
      myCompleted,
      total
    }
  });
});

const claimDonation = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('The donation identifier is invalid.', 400, 'INVALID_ID');
  }

  const ngo = await User.findById(req.user.userId);
  if (!ngo) throw new AppError('NGO account not found.', 404, 'USER_NOT_FOUND');

  const donation = await Donation.findOneAndUpdate(
    { _id: req.params.id, status: 'AVAILABLE' },
    {
      $set: {
        status: 'CLAIMED',
        claimedBy: req.user.userId,
        claimedAt: new Date()
      }
    },
    { new: true, runValidators: true }
  );

  if (!donation) {
    const exists = await Donation.exists({ _id: req.params.id });
    if (!exists) throw new AppError('Donation not found.', 404, 'DONATION_NOT_FOUND');
    throw new AppError('This donation has already been claimed or is unavailable.', 409, 'DONATION_UNAVAILABLE');
  }

  const emailResult = await sendClaimNotification(donation, ngo);

  res.json({
    success: true,
    message: 'Donation accepted successfully.',
    data: {
      donation,
      notification: emailResult
    }
  });
});

const completeDonation = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('The donation identifier is invalid.', 400, 'INVALID_ID');
  }

  const donation = await Donation.findOneAndUpdate(
    { _id: req.params.id, claimedBy: req.user.userId, status: 'CLAIMED' },
    { $set: { status: 'COMPLETED', completedAt: new Date() } },
    { new: true, runValidators: true }
  );

  if (!donation) {
    const ownedDonation = await Donation.findOne({ _id: req.params.id, claimedBy: req.user.userId }).select('status');
    if (!ownedDonation) throw new AppError('Donation not found in your account.', 404, 'DONATION_NOT_FOUND');
    throw new AppError('Only claimed donations can be marked as completed.', 409, 'INVALID_STATUS');
  }

  res.json({
    success: true,
    message: 'Donation marked as completed.',
    data: { donation }
  });
});

const releaseDonation = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('The donation identifier is invalid.', 400, 'INVALID_ID');
  }

  const donation = await Donation.findOneAndUpdate(
    { _id: req.params.id, claimedBy: req.user.userId, status: 'CLAIMED' },
    { $set: { status: 'AVAILABLE', claimedBy: null, claimedAt: null } },
    { new: true, runValidators: true }
  );

  if (!donation) {
    const ownedDonation = await Donation.findOne({ _id: req.params.id, claimedBy: req.user.userId }).select('status');
    if (!ownedDonation) throw new AppError('Donation not found in your account.', 404, 'DONATION_NOT_FOUND');
    throw new AppError('Only claimed donations can be released.', 409, 'INVALID_STATUS');
  }

  res.json({
    success: true,
    message: 'Donation returned to the available list.',
    data: { donation }
  });
});

module.exports = {
  createDonation,
  listAvailableDonations,
  listMyDonations,
  getDonationStats,
  claimDonation,
  completeDonation,
  releaseDonation
};
