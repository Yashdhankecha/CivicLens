const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Road = require('../models/Road');
const Contractor = require('../models/Contractor');
const Report = require('../models/Report');

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalRoads = await Road.countDocuments();
  const totalContractors = await Contractor.countDocuments();
  const totalReports = await Report.countDocuments();
  
  const pendingReports = await Report.countDocuments({ status: 'pending' });
  const verifiedReports = await Report.countDocuments({ status: 'verified' });
  const resolvedReports = await Report.countDocuments({ status: 'resolved' });
  
  // Get top reported roads
  const topReportedRoads = await Road.find()
    .sort({ totalReports: -1 })
    .limit(5)
    .select('name totalReports averageRating');
  
  // Get best contractors by rating
  const bestContractors = await Contractor.find()
    .sort({ averageRating: -1 })
    .limit(5)
    .select('name firmName averageRating totalReports');
  
  res.json({
    totalUsers,
    totalRoads,
    totalContractors,
    totalReports,
    pendingReports,
    verifiedReports,
    resolvedReports,
    topReportedRoads,
    bestContractors
  });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    await user.remove();
    res.json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

module.exports = {
  getDashboardStats,
  getUsers,
  deleteUser
};