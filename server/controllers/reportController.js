const asyncHandler = require('express-async-handler');
const Report = require('../models/Report');
const Road = require('../models/Road');
const Contractor = require('../models/Contractor');

// @desc    Create a new road report
// @route   POST /api/reports/road/:roadId
// @access  Public
const createRoadReport = asyncHandler(async (req, res) => {
  const { userName, userEmail, rating, description, photo } = req.body;
  const { roadId } = req.params;

  // Verify road exists
  const road = await Road.findById(roadId);
  if (!road) {
    res.status(404);
    throw new Error('Road not found');
  }

  const report = new Report({
    type: 'road',
    referenceId: roadId,
    userName,
    userEmail,
    rating,
    description,
    photo
  });

  const createdReport = await report.save();
  
  // Update road stats
  road.totalReports += 1;
  const totalRating = (road.averageRating * (road.totalReports - 1)) + rating;
  road.averageRating = totalRating / road.totalReports;
  await road.save();

  res.status(201).json(createdReport);
});

// @desc    Create a new contractor report
// @route   POST /api/reports/contractor/:contractorId
// @access  Public
const createContractorReport = asyncHandler(async (req, res) => {
  const { userName, userEmail, rating, description, photo } = req.body;
  const { contractorId } = req.params;

  // Verify contractor exists
  const contractor = await Contractor.findById(contractorId);
  if (!contractor) {
    res.status(404);
    throw new Error('Contractor not found');
  }

  const report = new Report({
    type: 'contractor',
    referenceId: contractorId,
    userName,
    userEmail,
    rating,
    description,
    photo
  });

  const createdReport = await report.save();
  
  // Update contractor stats
  contractor.totalReports += 1;
  const totalRating = (contractor.averageRating * (contractor.totalReports - 1)) + rating;
  contractor.averageRating = totalRating / contractor.totalReports;
  await contractor.save();

  res.status(201).json(createdReport);
});

// @desc    Get reports by type and reference ID
// @route   GET /api/reports/:type/:id
// @access  Public
const getReportsByReference = asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  
  // Validate type
  if (!['road', 'contractor'].includes(type)) {
    res.status(400);
    throw new Error('Invalid report type');
  }

  const reports = await Report.find({
    type,
    referenceId: id
  }).sort({ createdAt: -1 });

  res.json(reports);
});

// @desc    Verify a report
// @route   PUT /api/reports/:id/verify
// @access  Private/Admin
const verifyReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);

  if (report) {
    report.status = 'verified';
    const updatedReport = await report.save();
    res.json(updatedReport);
  } else {
    res.status(404);
    throw new Error('Report not found');
  }
});

module.exports = {
  createRoadReport,
  createContractorReport,
  getReportsByReference,
  verifyReport
};