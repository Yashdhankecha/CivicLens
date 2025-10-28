const express = require('express');
const router = express.Router();
const {
  getRoads,
  getRoadById,
  createRoad,
  updateRoad,
  deleteRoad
} = require('../controllers/roadController');
const { protect, admin, contractor } = require('../middleware/authMiddleware');

// Public routes
router.route('/').get(getRoads);
router.route('/:id').get(getRoadById);

// Admin routes
router.route('/').post(protect, admin, createRoad);
router.route('/:id').put(protect, admin, updateRoad).delete(protect, admin, deleteRoad);

module.exports = router;