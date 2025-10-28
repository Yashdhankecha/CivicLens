const asyncHandler = require('express-async-handler');
const Road = require('../models/Road');
const Contractor = require('../models/Contractor');

// @desc    Get all roads
// @route   GET /api/roads
// @access  Public
const getRoads = asyncHandler(async (req, res) => {
  const roads = await Road.find().populate('contractor', 'name firmName');
  res.json(roads);
});

// @desc    Get road by ID
// @route   GET /api/roads/:id
// @access  Public
const getRoadById = asyncHandler(async (req, res) => {
  const road = await Road.findById(req.params.id).populate('contractor', 'name firmName');
  
  if (road) {
    res.json(road);
  } else {
    res.status(404);
    throw new Error('Road not found');
  }
});

// @desc    Create a new road
// @route   POST /api/roads
// @access  Private/Admin
const createRoad = asyncHandler(async (req, res) => {
  const { name, type, city, contractor, totalCost, fundingSource, startDate, endDate } = req.body;

  const road = new Road({
    name,
    type,
    city,
    contractor,
    totalCost,
    fundingSource,
    startDate,
    endDate
  });

  const createdRoad = await road.save();
  res.status(201).json(createdRoad);
});

// @desc    Update a road
// @route   PUT /api/roads/:id
// @access  Private/Admin/Contractor
const updateRoad = asyncHandler(async (req, res) => {
  const { name, type, city, contractor, totalCost, fundingSource, progress, startDate, endDate, status } = req.body;

  const road = await Road.findById(req.params.id);

  if (road) {
    road.name = name || road.name;
    road.type = type || road.type;
    road.city = city || road.city;
    road.contractor = contractor || road.contractor;
    road.totalCost = totalCost || road.totalCost;
    road.fundingSource = fundingSource || road.fundingSource;
    road.progress = progress !== undefined ? progress : road.progress;
    road.startDate = startDate || road.startDate;
    road.endDate = endDate || road.endDate;
    road.status = status || road.status;

    const updatedRoad = await road.save();
    res.json(updatedRoad);
  } else {
    res.status(404);
    throw new Error('Road not found');
  }
});

// @desc    Delete a road
// @route   DELETE /api/roads/:id
// @access  Private/Admin
const deleteRoad = asyncHandler(async (req, res) => {
  const road = await Road.findById(req.params.id);

  if (road) {
    await road.remove();
    res.json({ message: 'Road removed' });
  } else {
    res.status(404);
    throw new Error('Road not found');
  }
});

module.exports = {
  getRoads,
  getRoadById,
  createRoad,
  updateRoad,
  deleteRoad
};