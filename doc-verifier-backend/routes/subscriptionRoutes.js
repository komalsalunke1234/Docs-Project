const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getUserSubscription,
  updateSubscription,
} = require('../controllers/subscriptionController');

const router = express.Router();

router.get('/', protect, getUserSubscription);
router.patch('/', protect, updateSubscription);

module.exports = router;
