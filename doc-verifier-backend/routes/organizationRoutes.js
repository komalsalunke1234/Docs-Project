const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const {
  createOrganization,
  getOrganizations,
} = require('../controllers/organizationController');

const router = express.Router();

router.post('/', protect, adminOnly, createOrganization);
router.get('/', protect, getOrganizations);

module.exports = router;
