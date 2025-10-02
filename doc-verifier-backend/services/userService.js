const User = require('../models/User');

const getUserById = async (userId) => {
  return await User.findById(userId).select('-passwordHash');
};

const getUserWithOrg = async (userId) => {
  return await User.findById(userId).populate('organization', 'name domain');
};

const isAdmin = async (userId) => {
  const user = await User.findById(userId);
  return user?.role === 'admin';
};

const getAllUsers = async () => {
  return await User.find().select('-passwordHash');
};

const deleteUserById = async (userId) => {
  return await User.findByIdAndDelete(userId);
};

module.exports = {
  getUserById,
  getUserWithOrg,
  isAdmin,
  getAllUsers,
  deleteUserById,
};
