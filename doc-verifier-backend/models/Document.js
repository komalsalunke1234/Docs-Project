const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filePath: { type: String, required: true },
  docType: { type: String, required: true },
  authority: { type: String, required: true },
  issuedTo: { type: String, required: true },
  issueDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  description: { type: String },
  status: { type: String, enum: ['pending', 'verified', 'rejected', 'expired'], default: 'pending' },
  verified: { type: Boolean, default: false },
  read: { type: Boolean, default: false },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization' },
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);
