const Cycle = require('../models/cycle');
const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');

// 🔧 Utilitaire pour vérifier un ObjectId valide
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// 📌 Ajouter un cycle à une école donnée (id dans params)
const addCycle = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: true, message: 'ID d\'école invalide.' });
  }

  try {
    const cycle = new Cycle({ ...req.body, school: id });
    await cycle.save();

    res.status(201).json({
      error: false,
      message: 'Cycle ajouté avec succès.',
      cycle
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

// 📌 Récupérer tous les cycles d'une école (via params)
const getAllCycles = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: true, message: 'ID d\'école invalide.' });
  }

  try {
    const cycles = await Cycle.find({ school: id });

    res.status(200).json({
      error: false,
      cycles
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

// 📌 Récupérer tous les cycles de l'école de l'utilisateur
const allCycles = asyncHandler(async (req, res) => {
  try {
    const cycles = await Cycle.find({ school: req.user.school });

    res.status(200).json({
      error: false,
      cycles
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

// 📌 Récupérer un cycle spécifique via son ID et l'école
const getCycle = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { cycle } = req.body;

  if (!isValidObjectId(id) || !isValidObjectId(cycle)) {
    return res.status(400).json({ error: true, message: 'ID invalide.' });
  }

  try {
    const foundCycle = await Cycle.findOne({ _id: cycle, school: id });

    if (!foundCycle) {
      return res.status(404).json({
        error: true,
        message: 'Cycle introuvable.'
      });
    }

    res.status(200).json({
      error: false,
      cycle: foundCycle
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message
    });
  }
});

module.exports = {
  addCycle,
  getAllCycles,
  allCycles,
  getCycle
};
