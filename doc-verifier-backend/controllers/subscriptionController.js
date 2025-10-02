const Subscription = require('../models/Subscription');

const getUserSubscription = async (req, res) => {
  const sub = await Subscription.findOne({ user: req.user._id });
  res.json(sub);
};

const updateSubscription = async (req, res) => {
  const { plan, expiresAt } = req.body;
  const sub = await Subscription.findOneAndUpdate(
    { user: req.user._id },
    { plan, expiresAt, active: true },
    { new: true, upsert: true }
  );
  res.json(sub);
};

module.exports = { getUserSubscription, updateSubscription };
