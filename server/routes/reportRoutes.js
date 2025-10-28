const express = require('express');
const router = express.Router();
const {
  createRoadReport,
  createContractorReport,
  getReportsByReference,
  verifyReport
} = require('../controllers/reportController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes for creating reports
router.route('/road/:roadId').post(createRoadReport);
router.route('/contractor/:contractorId').post(createContractorReport);

// Public route for getting reports
router.route('/:type/:id').get(getReportsByReference);

// Admin route for verifying reports
router.route('/:id/verify').put(protect, admin, verifyReport);

module.exports = router;