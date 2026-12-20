const VALID_STATUSES = ['AVAILABLE', 'CLAIMED', 'COMPLETED'];

function canCompleteDonation(status) {
  return status === 'CLAIMED';
}

function canReleaseDonation(status) {
  return status === 'CLAIMED';
}

function isValidDonationStatus(status) {
  return VALID_STATUSES.includes(status);
}

module.exports = {
  VALID_STATUSES,
  canCompleteDonation,
  canReleaseDonation,
  isValidDonationStatus
};
