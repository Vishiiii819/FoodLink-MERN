const FOOD_CATEGORIES = [
  'Prepared Meals',
  'Bakery',
  'Fruits & Vegetables',
  'Packaged Food',
  'Dairy',
  'Other'
];

const QUANTITY_UNITS = ['kg', 'litres', 'boxes', 'meals'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isRealDate(value) {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function validateRegistration(input = {}) {
  const data = {
    organizationName: cleanString(input.organizationName),
    contactName: cleanString(input.contactName),
    email: cleanString(input.email).toLowerCase(),
    phone: cleanString(input.phone).replace(/[\s()-]/g, ''),
    address: cleanString(input.address),
    password: typeof input.password === 'string' ? input.password : ''
  };
  const errors = [];

  if (data.organizationName.length < 2 || data.organizationName.length > 100) {
    errors.push('Organization name must contain 2 to 100 characters.');
  }
  if (data.contactName.length < 2 || data.contactName.length > 80) {
    errors.push('Contact name must contain 2 to 80 characters.');
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > 254) {
    errors.push('Enter a valid email address.');
  }
  if (!PHONE_PATTERN.test(data.phone)) {
    errors.push('Enter a valid phone number with 10 to 15 digits.');
  }
  if (data.address.length < 8 || data.address.length > 300) {
    errors.push('Address must contain 8 to 300 characters.');
  }
  if (data.password.length < 8 || data.password.length > 72) {
    errors.push('Password must contain 8 to 72 characters.');
  }

  return { data, errors };
}

function validateLogin(input = {}) {
  const data = {
    email: cleanString(input.email).toLowerCase(),
    password: typeof input.password === 'string' ? input.password : ''
  };
  const errors = [];

  if (!EMAIL_PATTERN.test(data.email)) errors.push('Enter a valid email address.');
  if (!data.password || data.password.length > 72) errors.push('Enter your password.');

  return { data, errors };
}

function validateDonation(input = {}) {
  const data = {
    donorName: cleanString(input.donorName),
    donorEmail: cleanString(input.donorEmail).toLowerCase(),
    donorPhone: cleanString(input.donorPhone).replace(/[\s()-]/g, ''),
    foodName: cleanString(input.foodName),
    category: cleanString(input.category),
    quantity: Number(input.quantity),
    unit: cleanString(input.unit),
    servings: input.servings === '' || input.servings === undefined ? undefined : Number(input.servings),
    pickupAddress: cleanString(input.pickupAddress),
    pickupDate: cleanString(input.pickupDate),
    pickupTime: cleanString(input.pickupTime),
    expiryDate: cleanString(input.expiryDate),
    notes: cleanString(input.notes)
  };
  const errors = [];

  if (data.donorName.length < 2 || data.donorName.length > 100) errors.push('Donor name must contain 2 to 100 characters.');
  if (!EMAIL_PATTERN.test(data.donorEmail) || data.donorEmail.length > 254) errors.push('Enter a valid donor email address.');
  if (!PHONE_PATTERN.test(data.donorPhone)) errors.push('Enter a valid donor phone number.');
  if (data.foodName.length < 2 || data.foodName.length > 100) errors.push('Food name must contain 2 to 100 characters.');
  if (!FOOD_CATEGORIES.includes(data.category)) errors.push('Select a valid food category.');
  if (!Number.isFinite(data.quantity) || data.quantity <= 0 || data.quantity > 10000) errors.push('Quantity must be greater than 0 and at most 10,000.');
  if (!QUANTITY_UNITS.includes(data.unit)) errors.push('Select a valid quantity unit.');
  if (data.servings !== undefined && (!Number.isInteger(data.servings) || data.servings < 1 || data.servings > 100000)) errors.push('Servings must be a whole number between 1 and 100,000.');
  if (data.pickupAddress.length < 8 || data.pickupAddress.length > 300) errors.push('Pickup address must contain 8 to 300 characters.');
  if (!isRealDate(data.pickupDate)) {
    errors.push('Enter a valid pickup date.');
  } else if (data.pickupDate < new Date().toISOString().slice(0, 10)) {
    errors.push('Pickup date cannot be in the past.');
  }
  if (!TIME_PATTERN.test(data.pickupTime)) errors.push('Enter a valid pickup time.');
  if (data.expiryDate && !isRealDate(data.expiryDate)) errors.push('Enter a valid expiry date.');
  if (data.expiryDate && isRealDate(data.pickupDate) && isRealDate(data.expiryDate) && data.expiryDate < data.pickupDate) errors.push('Expiry date cannot be before the pickup date.');
  if (data.notes.length > 1000) errors.push('Additional notes must contain at most 1,000 characters.');

  return { data, errors };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = {
  FOOD_CATEGORIES,
  QUANTITY_UNITS,
  cleanString,
  isRealDate,
  validateRegistration,
  validateLogin,
  validateDonation,
  escapeRegex
};
