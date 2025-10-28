const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getUsers,
  deleteUser
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Admin protected routes
router.route('/stats').get(protect, admin, getDashboardStats);
router.route('/users').get(protect, admin, getUsers);
router.route('/users/:id').delete(protect, admin, deleteUser);

module.exports = router;