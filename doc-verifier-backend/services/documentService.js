const Document = require('../models/Document');
const Alert = require('../models/Alert');

const createDocument = async ({ userId, filePath, organizationId }) => {
  const expiryDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
  return await Document.create({
    user: userId,
    filePath,
    expiryDate,
    organization: organizationId,
  });
};

const getAllDocuments = async () => {
  return await Document.find().populate('user', 'name email');
};

const getDocumentsByUser = async (userId) => {
  return await Document.find({ user: userId });
};

const getExpiredDocuments = async (userId) => {
  const now = new Date();
  return await Document.find({ user: userId, expiryDate: { $lt: now } });
};

const getVerifiedDocuments = async () => {
  return await Document.find({ status: 'verified' });
};

const getPendingDocuments = async () => {
  return await Document.find({ status: 'pending' });
};

const verifyDocument = async (docId, adminId) => {
  const doc = await Document.findById(docId);
  if (!doc) throw new Error('Document not found');

  doc.status = 'verified';
  doc.verifiedBy = adminId;
  await doc.save();

  await Alert.create({
    user: doc.user,
    message: `Your document "${doc._id}" has been verified.`,
  });

  return doc;
};

const rejectDocument = async (docId, adminId) => {
  const doc = await Document.findById(docId);
  if (!doc) throw new Error('Document not found');

  doc.status = 'rejected';
  doc.verifiedBy = adminId;
  await doc.save();

  await Alert.create({
    user: doc.user,
    message: `Your document "${doc._id}" was rejected.`,
  });

  return doc;
};

const deleteDocument = async (docId) => {
  return await Document.findByIdAndDelete(docId);
};

module.exports = {
  createDocument,
  getAllDocuments,
  getDocumentsByUser,
  getExpiredDocuments,
  getVerifiedDocuments,
  getPendingDocuments,
  verifyDocument,
  rejectDocument,
  deleteDocument,
};
