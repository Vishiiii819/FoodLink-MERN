const test = require('node:test');
const assert = require('node:assert/strict');
const {
  VALID_STATUSES,
  canCompleteDonation,
  canReleaseDonation,
  isValidDonationStatus
} = require('../src/utils/donationRules');

test('only a claimed donation can be completed', () => {
  assert.equal(canCompleteDonation('CLAIMED'), true);
  assert.equal(canCompleteDonation('AVAILABLE'), false);
  assert.equal(canCompleteDonation('COMPLETED'), false);
});

test('only a claimed donation can be released', () => {
  assert.equal(canReleaseDonation('CLAIMED'), true);
  assert.equal(canReleaseDonation('AVAILABLE'), false);
  assert.equal(canReleaseDonation('COMPLETED'), false);
});

test('donation status validation accepts supported states only', () => {
  assert.deepEqual(VALID_STATUSES, ['AVAILABLE', 'CLAIMED', 'COMPLETED']);
  assert.equal(isValidDonationStatus('AVAILABLE'), true);
  assert.equal(isValidDonationStatus('DELETED'), false);
});
