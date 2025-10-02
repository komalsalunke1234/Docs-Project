const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../utils/fileHelper'); // Assuming Multer setup here
const {
  uploadDocument,
  getUserDocuments,
  getExpiredDocuments,
} = require('../controllers/documentController');

const router = express.Router();

router.post('/upload', protect, upload.single('document'), uploadDocument);
router.get('/', protect, getUserDocuments);
router.get('/expired', protect, getExpiredDocuments);

module.exports = router;
