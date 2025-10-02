const mongoose = require('mongoose');
const Document = require('../models/Document');
const Alert = require('../models/Alert');
const { logger } = require('../utils/logger');
require('dotenv').config();
require('../config/db'); // Ensure DB connection is established

const runDocumentExpiryJob = async () => {
  try {
    const now = new Date();

    // Find documents that are past expiry and not yet marked as expired
    const expiredDocs = await Document.find({
      expiryDate: { $lt: now },
      status: { $ne: 'expired' },
    });

    for (const doc of expiredDocs) {
      doc.status = 'expired';
      await doc.save();

      // Create alert for the user
      await Alert.create({
        user: doc.user,
        message: `Your document "${doc._id}" has expired.`,
      });

      logger.info(`Document ${doc._id} marked as expired`);
    }

    logger.info(`✅ Expiry job completed. ${expiredDocs.length} documents updated.`);
  } catch (error) {
    logger.error('❌ Expiry job failed:', error);
  } finally {
    mongoose.connection.close();
  }
};

runDocumentExpiryJob();
