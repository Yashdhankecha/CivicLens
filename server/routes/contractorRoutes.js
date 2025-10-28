const express = require('express');
const router = express.Router();
const {
  getContractors,
  getContractorById,
  createContractor,
  updateContractor,
  deleteContractor
} = require('../controllers/contractorController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.route('/').get(getContractors);
router.route('/:id').get(getContractorById);

// Admin routes
router.route('/').post(protect, admin, createContractor);
router.route('/:id').put(protect, admin, updateContractor).delete(protect, admin, deleteContractor);

module.exports = router;