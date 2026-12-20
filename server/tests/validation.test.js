const test = require('node:test');
const assert = require('node:assert/strict');
const {
  isRealDate,
  validateRegistration,
  validateLogin,
  validateDonation,
  escapeRegex
} = require('../src/utils/validation');

function dateOffset(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const validDonation = {
  donorName: 'Riya Sharma',
  donorEmail: 'DONOR@example.com',
  donorPhone: '+919876543210',
  foodName: 'Fresh meal boxes',
  category: 'Prepared Meals',
  quantity: 20,
  unit: 'meals',
  servings: 20,
  pickupAddress: 'Kothrud, Pune, Maharashtra',
  pickupDate: dateOffset(3),
  pickupTime: '18:30',
  expiryDate: dateOffset(3),
  notes: 'Keep the boxes covered.'
};

test('registration accepts valid NGO details and normalizes email', () => {
  const result = validateRegistration({
    organizationName: 'Helping Hands Trust',
    contactName: 'Aarav Shah',
    email: 'TEAM@EXAMPLE.ORG',
    phone: '+91 98765 43210',
    address: 'Baner, Pune, Maharashtra',
    password: 'StrongPass123'
  });

  assert.equal(result.errors.length, 0);
  assert.equal(result.data.email, 'team@example.org');
  assert.equal(result.data.phone, '+919876543210');
});

test('registration rejects a short password', () => {
  const result = validateRegistration({
    organizationName: 'Helping Hands',
    contactName: 'Aarav Shah',
    email: 'team@example.org',
    phone: '9876543210',
    address: 'Baner, Pune, Maharashtra',
    password: 'short'
  });

  assert.ok(result.errors.some(error => error.includes('Password')));
});

test('login accepts a valid email and password', () => {
  const result = validateLogin({ email: 'TEAM@example.org', password: 'StrongPass123' });
  assert.equal(result.errors.length, 0);
  assert.equal(result.data.email, 'team@example.org');
});

test('login rejects an invalid email', () => {
  const result = validateLogin({ email: 'invalid-email', password: 'StrongPass123' });
  assert.ok(result.errors.some(error => error.includes('email')));
});

test('donation accepts valid details and normalizes donor email', () => {
  const result = validateDonation(validDonation);
  assert.equal(result.errors.length, 0);
  assert.equal(result.data.donorEmail, 'donor@example.com');
});

test('donation rejects an unsupported category', () => {
  const result = validateDonation({ ...validDonation, category: 'Unknown food' });
  assert.ok(result.errors.some(error => error.includes('category')));
});

test('donation rejects zero quantity', () => {
  const result = validateDonation({ ...validDonation, quantity: 0 });
  assert.ok(result.errors.some(error => error.includes('Quantity')));
});

test('donation rejects an invalid pickup date', () => {
  const result = validateDonation({ ...validDonation, pickupDate: '2026-02-30' });
  assert.ok(result.errors.some(error => error.includes('pickup date')));
});

test('donation rejects an expiry date before pickup', () => {
  const result = validateDonation({
    ...validDonation,
    pickupDate: dateOffset(3),
    expiryDate: dateOffset(2)
  });
  assert.ok(result.errors.some(error => error.includes('Expiry date')));
});

test('date validation rejects impossible calendar dates', () => {
  assert.equal(isRealDate('2026-02-30'), false);
  assert.equal(isRealDate(dateOffset(3)), true);
});

test('donation rejects a pickup date in the past', () => {
  const result = validateDonation({ ...validDonation, pickupDate: '2000-01-01' });
  assert.ok(result.errors.some(error => error.includes('cannot be in the past')));
});

test('regex escaping treats search input as literal text', () => {
  assert.equal(escapeRegex('meal.(box)+'), 'meal\\.\\(box\\)\\+');
});
