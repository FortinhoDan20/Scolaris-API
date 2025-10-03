const School = require("../models/school");
const bcryptjs = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const Cycle = require("../models/cycle");
const User = require("../models/user");
const Account = require("../models/account");
const Options = require("../models/option");
const Promoter = require('../models/promoter')
const classroom = require('../models/classroom');
const Classroom = require("../models/classroom");
const mongoose = require('mongoose')
const LogActivity =require("../models/activityLog") ; // 👈 ton modèle logActivity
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
  const page = Math.max(1, parseInt(req.query.page)) || 1;
  const limit = Math.min(100, parseInt(req.query.limit)) || 10;


       // Échapper les regex dangereuses
  const escapeRegex = (text) =>
    text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");

  const search = req.query.search ? escapeRegex(req.query.search.trim()) : "";
  const promoterName = req.query.promoterName ? escapeRegex(req.query.promoterName.trim()) : "";
  let sort = req.query.sort || "-createdAt";

  const filter = {};

  // 🔍 Recherche école par nom
  if (search) {
    filter.$or =[
        { schoolName: { $regex: search, $options: "i" }},
         { slug: { $regex: search, $options: "i" }}
    ]
  }

  // 🔍 Recherche par nom du promoteur
  if (promoterName) {
    const promoters = await Promoter.find({
      name: { $regex: promoterName, $options: "i" },
      
    }).select("_id");
    if (promoters.length > 0) {
      filter.promoter = { $in: promoters.map((p) => p._id) };
    } else {
      // Aucun promoteur trouvé => pas d'écoles correspondantes
      return res.status(200).json({
        error: false,
        message: "Aucune école trouvée",
        total: 0,
        page,
        pages: 0,
        schools: [],
      });
    }
  }

  // ✅ Sécuriser le tri
  const allowedSorts = ["createdAt", "-createdAt", "name", "-name"];
  if (!allowedSorts.includes(sort)) {
    sort = "-createdAt";
  }

  const total = await School.countDocuments(filter);

  const schools = await School.find(filter)
    .populate("promoter", "firstname name  lastname email") // on récupère seulement ce qu’il faut
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit)
    .lean()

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
    const schoolId = req.params.id;

    const schoolData = await School.aggregate([
      // 🎯 On cible l'école par son _id
      { $match: { _id: new mongoose.Types.ObjectId(schoolId) } },

      // 🔗 Récupérer le promoteur
      {
        $lookup: {
          from: "promoters", // nom de la collection (⚠️ pas le modèle)
          localField: "promoter",
          foreignField: "_id",
          as: "promoter",
        },
      },
      { $unwind: { path: "$promoter", preserveNullAndEmptyArrays: true } },

      // 🔗 Récupérer les cycles
      {
        $lookup: {
          from: "cycles",
          localField: "_id",
          foreignField: "school",
          as: "cycles",
        },
      },

      // 🔗 Récupérer les options
      {
        $lookup: {
          from: "options",
          localField: "_id",
          foreignField: "school",
          as: "options",
        },
      },

      // 🔗 Récupérer les classes
      {
        $lookup: {
          from: "classrooms",
          localField: "_id",
          foreignField: "school",
          as: "classrooms",
        },
      },

      // 🔗 Récupérer les comptes liés
      {
        $lookup: {
          from: "accounts",
          localField: "_id",
          foreignField: "school",
          as: "accounts",
        },
      },

      // 🔗 Peupler les `user` des comptes
      {
        $lookup: {
          from: "users",
          localField: "accounts.user",
          foreignField: "_id",
          as: "users",
        },
      },

      // 🔗 Peupler les `promoter` des comptes
      {
        $lookup: {
          from: "promoters",
          localField: "accounts.promoter",
          foreignField: "_id",
          as: "accountPromoters",
        },
      },

      // 🧹 Nettoyer les champs sensibles
      {
        $project: {
          "accounts.password": 0,
          "accounts.username": 0,
        },
      },
    ]);

    if (!schoolData || schoolData.length === 0) {
      return res.status(404).json({
        error: true,
        message: "École introuvable",
      });
    }

    res.status(200).json({
      error: false,
      ...schoolData[0], // car aggregate renvoie un tableau
    });
  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

const blockSchool = asyncHandler(async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 🔄 Toggle isLocked avec $bit
    const updatedSchool = await School.findOneAndUpdate(
      { _id: req.params.id },
      { $bit: { isLocked: { xor: 1 } } },
      { new: true, session }
    );

    if (!updatedSchool) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({
        error: true,
        message: "École introuvable",
      });
    }

    // 📝 Log activité
    await LogActivity.create(
      [
        {
          user: req.user?._id, // 👈 si tu as un utilisateur connecté
          action: updatedSchool.isLocked ? "BLOCK_SCHOOL" : "UNBLOCK_SCHOOL",
          description: `École ${updatedSchool.name} ${
            updatedSchool.isLocked ? "bloquée" : "débloquée"
          } par ${req.user?.name || "système"}`,
          school: updatedSchool._id,
          date: new Date(),
        },
      ],
      { session }
    );

    // ✅ Valider la transaction
    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      error: false,
      message: updatedSchool.isLocked
        ? "L'école a été bloquée"
        : "L'école a été débloquée",
      school: updatedSchool,
    });
  } catch (e) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({
      error: true,
      message: e.message,
    });
  }
});

//user space

module.exports = { addSchool, getAllSchools, getSchool, blockSchool };
