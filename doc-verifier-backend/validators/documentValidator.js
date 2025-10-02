const { body } = require('express-validator');

const uploadValidator = [
  body('file').custom((value, { req }) => {
    if (!req.file) throw new Error('File is required');
    return true;
  }),
];

module.exports = { uploadValidator };
