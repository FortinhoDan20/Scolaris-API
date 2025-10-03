const Classroom = require('../models/classroom');
const Register = require('../models/registration');
const asyncHandler = require('express-async-handler');

// ===== Ajouter une classe =====
const addClassroom = asyncHandler(async (req, res) => {
  const { name, cycle, optionName } = req.body;

  if (!name || !cycle) {
    return res.status(400).json({
      error: true,
      message: "Le nom et le cycle de la classe sont obligatoires",
    });
  }

  try {
    const classroom = new Classroom({ ...req.body, school: req.params.id });
    await classroom.save();

    res.status(201).json({
      error: false,
      message: "Classe ajoutée avec succès",
      classroom,
    });
  } catch (e) {
    res.status(500).json({ error: true, message: e.message });
  }
});

// ===== Récupérer toutes les classes d’une école ou d’un cycle =====
const getAllClassrooms = asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const skip = (page - 1) * limit
    const query = {};

    // Si on fournit un cycle, on filtre par cycle
    if (req.params.id) {
      query.school = req.params.id;
    }
    
    const total = await Classroom.countDocuments()
    const classrooms = await Classroom.find(query)
      .populate("cycle", "name")
      .skip(skip)
      .limit(limit)
      .lean()

    res.status(200).json({ 
      error: false, 
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      classrooms });
  } catch (e) {
    res.status(500).json({ error: true, message: e.message });
  }
});

// ===== Récupérer une classe et ses inscriptions =====
const getClassroom = asyncHandler(async (req, res) => {
  try {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) {
      return res.status(404).json({ error: true, message: "Classe non trouvée" });
    }

    // Pagination pour les inscriptions
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const registers = await Register.find({ classroom: req.params.id })
      .populate(['school', 'student', 'options', 'cycle', 'schoolYear'])
      .skip(skip)
      .limit(limit);

    const totalRegisters = await Register.countDocuments({ classroom: req.params.id });

    res.status(200).json({
      error: false,
      classroom,
      registers,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalRegisters / limit),
        totalRegisters,
      },
    });
  } catch (e) {
    res.status(500).json({ error: true, message: e.message });
  }
});

// ===== Récupérer les classes par cycle et option =====
const getCycleClassrooms = asyncHandler(async (req, res) => {
  try {
    const { cycle, optionName } = req.body;

    if (!cycle && !optionName) {
      return res.status(400).json({
        error: true,
        message: "Veuillez fournir au moins un filtre (cycle ou optionName)",
      });
    }

    const query = { school: req.user.school };
    if (cycle) query.cycle = cycle;
    if (optionName) query.optionName = optionName;

    const classrooms = await Classroom.find(query);

    res.status(200).json({ error: false, classrooms });
  } catch (e) {
    res.status(500).json({ error: true, message: e.message });
  }
});

module.exports = { addClassroom, getAllClassrooms, getClassroom, getCycleClassrooms };
