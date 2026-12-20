const mongoose = require('mongoose');
const { FOOD_CATEGORIES, QUANTITY_UNITS } = require('../utils/validation');
const { VALID_STATUSES } = require('../utils/donationRules');

const donationSchema = new mongoose.Schema({
  donorName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  donorEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    maxlength: 254
  },
  donorPhone: {
    type: String,
    required: true,
    trim: true
  },
  foodName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  category: {
    type: String,
    required: true,
    enum: FOOD_CATEGORIES
  },
  quantity: {
    type: Number,
    required: true,
    min: 0.01,
    max: 10000
  },
  unit: {
    type: String,
    required: true,
    enum: QUANTITY_UNITS
  },
  servings: {
    type: Number,
    min: 1,
    max: 100000
  },
  pickupAddress: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300
  },
  pickupDate: {
    type: String,
    required: true
  },
  pickupTime: {
    type: String,
    required: true
  },
  expiryDate: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: '',
    maxlength: 1000
  },
  status: {
    type: String,
    enum: VALID_STATUSES,
    default: 'AVAILABLE',
    index: true
  },
  claimedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true
  },
  claimedAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true,
  versionKey: false
});

donationSchema.index({ status: 1, createdAt: -1 });
donationSchema.index({ category: 1, status: 1 });

donationSchema.set('toJSON', {
  transform(document, returned) {
    delete returned.__v;
    return returned;
  }
});

module.exports = mongoose.model('Donation', donationSchema);
