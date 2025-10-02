const Document = require('../models/Document');

const uploadDocument = async (req, res) => {
  try {
    console.log('File:', req.file);       // Check if file is received
    console.log('Body:', req.body);       // Check if metadata is received

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const {
      docType,
      authority,
      issuedTo,
      issueDate,
      expiryDate,
      description,
    } = req.body;

    // Validate required fields
    if (!docType || !authority || !issuedTo || !issueDate || !expiryDate) {
      return res.status(400).json({ message: 'Missing required metadata' });
    }

    // Save to MongoDB
    const newDoc = await Document.create({
      user: req.user._id,
      filePath: `uploads/${req.file.filename}`,
      docType,
      authority,
      issuedTo,
      issueDate,
      expiryDate,
      description,
      verified: false,
      read: false,
    });

    res.status(201).json({ message: 'Document uploaded successfully', document: newDoc });
  } catch (err) {
    console.error('Upload error:', err); // 🔥 This will show the real reason
    res.status(500).json({ message: 'Upload failed' });
  }
};


const getUserDocuments = async (req, res) => {
  const docs = await Document.find({ user: req.user._id });
  res.json(docs);
};

const getExpiredDocuments = async (req, res) => {
  const now = new Date();
  const expiredDocs = await Document.find({ user: req.user._id, expiryDate: { $lt: now } });
  res.json(expiredDocs);
};

module.exports = { uploadDocument, getUserDocuments, getExpiredDocuments };
