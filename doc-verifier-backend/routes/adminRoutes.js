const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const Document = require('../models/Document');
const Alert = require('../models/Alert');

const router = express.Router();

// Get pending documents
router.get('/documents/pending', protect, adminOnly, async (req, res) => {
  const docs = await Document.find({ status: 'pending' }).populate('user', 'email');
  res.json(docs);
});

// Verify document
router.patch('/documents/:id/verify', protect, adminOnly, async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  doc.status = 'verified';
  doc.verifiedBy = req.user._id;
  await doc.save();

  await Alert.create({
    user: doc.user,
    message: `Your document "${doc._id}" has been verified.`,
  });

  res.json({ message: 'Document verified', doc });
});

// Reject document
router.patch('/documents/:id/reject', protect, adminOnly, async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  doc.status = 'rejected';
  doc.verifiedBy = req.user._id;
  await doc.save();

  await Alert.create({
    user: doc.user,
    message: `Your document "${doc._id}" was rejected.`,
  });

  res.json({ message: 'Document rejected', doc });
});

// Get expired documents
router.get('/documents/expired', protect, adminOnly, async (req, res) => {
  const now = new Date();
  const expiredDocs = await Document.find({ expiryDate: { $lt: now } }).populate('user', 'email');
  res.json(expiredDocs);
});

module.exports = router;
