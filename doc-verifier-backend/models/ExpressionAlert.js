const mongoose = require('mongoose');

const expressionAlertSchema = new mongoose.Schema({
  expression: { type: String, required: true },
  triggeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  context: { type: String },
  severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'info' },
}, { timestamps: true });

module.exports = mongoose.model('ExpressionAlert', expressionAlertSchema);
