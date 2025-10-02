const Alert = require('../models/Alert');

const getAlerts = async (req, res) => {
  const alerts = await Alert.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(alerts);
};

const markAllRead = async (req, res) => {
  await Alert.updateMany({ user: req.user._id }, { $set: { read: true } });
  res.json({ message: 'All alerts marked as read' });
};

module.exports = { getAlerts, markAllRead };
