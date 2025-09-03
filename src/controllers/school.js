const School = require("../models/school");
const bcryptjs = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const Cycle = require("../models/cycle");
const User = require("../models/user");
const Account = require("../models/account");
const Options = require("../models/option");

//Administrator  space
const addSchool = asyncHandler(async (req, res) => {
  try {
    const school = new School({ ...req.body, owner: req.params.id });

    await school.save();

    res.status(201).json({
      error: false,
      message: "successful added school",
      school,
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

const getAllSchools = asyncHandler(async (req, res) => {
  // Query params
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || "";
  const promoter = req.query.promoter || null;
  const sort = req.query.sort || "createdAt"; // or '-createdAt'

  const filter = {};

  // 🔍 Search by name (case-insensitive)
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

  // 🎯 Filter by promoter ID
  if (promoter) {
    filter.promoter = promoter;
  }

  const total = await School.countDocuments(filter);

  const schools = await School.find(filter)
    .populate("promoter")
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    error: false,
    message: "Liste des écoles récupérée avec succès",
    total,
    page,
    pages: Math.ceil(total / limit),
    schools,
  });
});

const getSchool = asyncHandler(async (req, res) => {
  try {
    const school = await School.findById(req.params.id).populate(["promoter"]);
    const cycle = await Cycle.find({ school: school._id });
    const options = await Options.find({ school: school._id });
    const users = await Account.find({ school: school._id })
      .select("-password")
      .populate('user', 'name lastname sex phone email')
      .populate('promoter', 'name lastname sex phone email')
      .select("-username");

    res.status(200).json({
      error: false,
      school,
      cycle,
      options,
      users,
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

const blockSchool = asyncHandler(async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (school.isLocked) {
      await school.findByIdAndUpdate(
        req.params.id,
        { isLocked: false },
        { new: true }
      );
    } else {
      await school.findByIdAndUpdate(
        req.params.id,
        { isLocked: true },
        { new: true }
      );
    }
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

//user space

module.exports = { addSchool, getAllSchools, getSchool, blockSchool };
