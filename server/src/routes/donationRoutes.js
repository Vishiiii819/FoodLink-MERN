const express = require('express');
const {
  createDonation,
  listAvailableDonations,
  listMyDonations,
  getDonationStats,
  claimDonation,
  completeDonation,
  releaseDonation
} = require('../controllers/donationController');
const { requireAuth, requireNgo } = require('../middleware/auth');

const router = express.Router();

router.get('/', listAvailableDonations);
router.post('/', createDonation);
router.get('/mine', requireAuth, requireNgo, listMyDonations);
router.get('/stats', requireAuth, requireNgo, getDonationStats);
router.patch('/:id/claim', requireAuth, requireNgo, claimDonation);
router.patch('/:id/complete', requireAuth, requireNgo, completeDonation);
router.patch('/:id/release', requireAuth, requireNgo, releaseDonation);

module.exports = router;
