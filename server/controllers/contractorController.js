const asyncHandler = require('express-async-handler');
const Contractor = require('../models/Contractor');

// @desc    Get all contractors
// @route   GET /api/contractors
// @access  Public
const getContractors = asyncHandler(async (req, res) => {
  const contractors = await Contractor.find();
  res.json(contractors);
});

// @desc    Get contractor by ID
// @route   GET /api/contractors/:id
// @access  Public
const getContractorById = asyncHandler(async (req, res) => {
  const contractor = await Contractor.findById(req.params.id);
  
  if (contractor) {
    res.json(contractor);
  } else {
    res.status(404);
    throw new Error('Contractor not found');
  }
});

// @desc    Create a new contractor
// @route   POST /api/contractors
// @access  Private/Admin
const createContractor = asyncHandler(async (req, res) => {
  const { name, firmName, licenseNumber, contactNumber, email, address } = req.body;

  // Check if contractor already exists
  const contractorExists = await Contractor.findOne({ email });
  if (contractorExists) {
    res.status(400);
    throw new Error('Contractor already exists');
  }

  const contractor = new Contractor({
    name,
    firmName,
    licenseNumber,
    contactNumber,
    email,
    address
  });

  const createdContractor = await contractor.save();
  res.status(201).json(createdContractor);
});

// @desc    Update a contractor
// @route   PUT /api/contractors/:id
// @access  Private/Admin
const updateContractor = asyncHandler(async (req, res) => {
  const { name, firmName, licenseNumber, contactNumber, email, address } = req.body;

  const contractor = await Contractor.findById(req.params.id);

  if (contractor) {
    contractor.name = name || contractor.name;
    contractor.firmName = firmName || contractor.firmName;
    contractor.licenseNumber = licenseNumber || contractor.licenseNumber;
    contractor.contactNumber = contactNumber || contractor.contactNumber;
    contractor.email = email || contractor.email;
    contractor.address = address || contractor.address;

    const updatedContractor = await contractor.save();
    res.json(updatedContractor);
  } else {
    res.status(404);
    throw new Error('Contractor not found');
  }
});

// @desc    Delete a contractor
// @route   DELETE /api/contractors/:id
// @access  Private/Admin
const deleteContractor = asyncHandler(async (req, res) => {
  const contractor = await Contractor.findById(req.params.id);

  if (contractor) {
    await contractor.remove();
    res.json({ message: 'Contractor removed' });
  } else {
    res.status(404);
    throw new Error('Contractor not found');
  }
});

module.exports = {
  getContractors,
  getContractorById,
  createContractor,
  updateContractor,
  deleteContractor
};