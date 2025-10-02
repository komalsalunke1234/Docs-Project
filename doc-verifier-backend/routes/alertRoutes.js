const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getAlerts,
  markAllRead,
} = require('../controllers/alertController');

const router = express.Router();

router.get('/', protect, getAlerts);
router.patch('/read-all', protect, markAllRead);

module.exports = router;
