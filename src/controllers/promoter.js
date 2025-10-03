const mongoose = require("mongoose");
const Promoter = require("../models/promoter");
const Account = require("../models/account");
const School = require("../models/school");
const bcryptjs = require("bcryptjs");
const asyncHandler = require("express-async-handler");

/**
 * @desc Ajouter un promoteur avec son école et son compte
 * @route POST /api/promoters
 * @access Private (admin)
 */
const addPromoter = asyncHandler(async(req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const { name, lastname, firstname, gender, phone, email, username, password, address, schoolName, slug } = req.body;

        if (!username || !password || !schoolName || !address || !slug) {
            res.status(400);
            throw new Error("Tous les champs requis doivent être remplis ❌");
        }

        const existingAccount = await Account.findOne({ username });
        if (existingAccount) {
            res.status(400);
            throw new Error("Nom d'utilisateur déjà utilisé ❌");
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const promoter = new Promoter({ name, lastname, firstname, gender, phone, email });
        await promoter.save({ session });

        const school = new School({
            promoter: promoter._id,
            schoolName,
            slug,
            address
        });
        await school.save({ session });

        const account = new Account({
            school: school._id,
            username,
            role: "promoter",
            promoter: promoter._id,
            isPromoter: true,
            password: hashedPassword
        });
        await account.save({ session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            error: false,
            message: "Promoteur ajouté avec succès ✅ ",
            promoter,
            account: {...account.toObject(), password: undefined },
            school
        });
    } catch (e) {
        await session.abortTransaction();
        session.endSession();
        res.status(res.statusCode || 500).json({ error: true, message: e.message });
    }
});

/**
 * @desc Liste paginée des promoteurs
 * @route GET /api/promoters
 * @access Private (admin)
 */
const getAllPromoters = asyncHandler(async(req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

     // Échapper les regex dangereuses
  const escapeRegex = (text) =>
    text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");


    const search = req.query.search ? escapeRegex(req.query.search.trim()) : "";
    const gender = req.query.gender || "all";
    const sortField = req.query.sortField || "createdAt";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

    // Build filter object
    const filter = {};
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { lastname: { $regex: search, $options: "i" } },
            { firstname: { $regex: search, $options: "i" } },
        ];
    }
    if (gender !== "all") {
        filter.gender = gender;
    }

    const total = await Promoter.countDocuments(filter);
    const promoters = await Promoter.find(filter)
        .sort({
            [sortField]: sortOrder
        })
        .skip(skip)
        .limit(limit)
        .lean();

    res.status(200).json({
        error: false,
        page,
        totalPages: Math.ceil(total / limit),
        totalPromoters: total,
        promoters,
    });
});


/**
 * @desc Récupérer un promoteur par ID
 * @route GET /api/promoters/:id
 * @access Private
 */
const getPromoter = asyncHandler(async(req, res) => {
      // Vérifier si l'ID est valide (MongoDB ObjectId)
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: true,
        message: "ID du promoteur invalide",
      });
    }
    const promoter = await Promoter.findById(req.params.id).lean();
    if (!promoter) {
        res.status(404);
        throw new Error("Promoteur non trouvé");
    }

    const schools = await School.find({ promoter: req.params.id }).lean();
    const account = await Account.findOne({ promoter: req.params.id }).select("-password").lean()

    console.log("l'ecole :", schools, account)

    res.status(200).json({
        error: false,
        promoter,
        schools,
        account
    });
});

/**
 * @desc Profil du promoteur connecté
 * @route GET /api/promoters/profile
 * @access Private (promoter)
 */
const profile = asyncHandler(async(req, res) => {
    if (!req.account) {
        res.status(401);
        throw new Error("Non autorisé");
    }

    const account = await Account.findById(req.account._id)
        .populate("promoter")
        .select("-password")
        .lean();

    if (!account) {
        res.status(404);
        throw new Error("Compte introuvable");
    }

    res.status(200).json({
        error: false,
        account
    });
});

/**
 * @desc Mettre à jour un promoteur
 * @route PATCH /api/promoters/:id
 * @access Private (admin ou promoteur)
 */
const updatePromoter = asyncHandler(async(req, res) => {
    const allowedFields = ["address", "phone", "email", "name"];
    const updates = {};

    allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const promoter = await Promoter.findByIdAndUpdate(req.params.id, updates, {
        new: true
    });

    if (!promoter) {
        res.status(404);
        throw new Error("Promoteur non trouvé");
    }

    res.status(200).json({
        error: false,
        message: "Mise à jour effectuée avec succès",
        promoter
    });
});

module.exports = {
    addPromoter,
    getAllPromoters,
    getPromoter,
    profile,
    updatePromoter
};