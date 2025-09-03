const User = require('../models/user');
const Account = require('../models/account');
const bcryptjs = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const { body } = require('express-validator');

// ---------------------
// Validation : ajout utilisateur
// ---------------------
const validateAddUser = [
    body('username')
    .trim()
    .notEmpty().withMessage("Le nom d'utilisateur est obligatoire")
    .isLength({ min: 3 }).withMessage("Minimum 3 caractères"),
    body('role')
    .notEmpty().withMessage("Le rôle est obligatoire"),
    body('password')
    .isLength({ min: 6 }).withMessage("Mot de passe trop court"),
    body('phone')
    .notEmpty().withMessage("Numéro de téléphone invalide. Commence toujours +243")
    .isLength({ max: 13 }).withMessage("Miximum 13 caractères"),
    body('schoolName')
    .optional()
    .isString().withMessage("Nom de l'école invalide"),
];

// ---------------------
// Ajouter un utilisateur
// ---------------------
const addUser = asyncHandler(async(req, res) => {
    const { username, role, address, schoolName, slug, password } = req.body;

    // Vérifier si le username existe déjà
    const existingAccount = await Account.findOne({ username });
    if (existingAccount) {
        return res.status(400).json({ error: true, message: "Nom d'utilisateur déjà pris" });
    }

    // Hash du mot de passe
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // Création sécurisée
    const user = new User({
        address,
        schoolName,
        slug,
        school: req.params.id
    });

    const account = new Account({
        username,
        role,
        school: req.params.id,
        user: user._id,
        isPromoter: false,
        password: hashedPassword
    });

    await user.save();
    await account.save();

    res.status(201).json({
        error: false,
        message: "Utilisateur créé avec succès",
        user,
        account
    });
});

// ---------------------
// Récupérer tous les utilisateurs
// ---------------------
const getAllUsers = asyncHandler(async(req, res) => {
    const users = await User.find({ school: req.params.id })
        .populate('school')
        .lean();

    res.status(200).json({
        error: false,
        users
    });
});

// ---------------------
// Récupérer un utilisateur
// ---------------------
const getUser = asyncHandler(async(req, res) => {
    const user = await User.findById(req.params.id)
        .populate('school')
        .lean();

    if (!user) {
        return res.status(404).json({ error: true, message: "Utilisateur introuvable" });
    }

    res.status(200).json({
        error: false,
        user
    });
});

// ---------------------
// Profil de l'utilisateur connecté
// ---------------------
const profile = asyncHandler(async(req, res) => {
    if (!req.account._id) {
        return res.status(401).json({ error: true, message: "Non autorisé" });
    }

    const account = await Account.findById(req.account._id)
        .populate('user')
        .populate('school')
        .lean();

    if (!account) {
        return res.status(404).json({ error: true, message: "Compte introuvable" });
    }

    res.status(200).json({
        error: false,
        account
    });
});

// ---------------------
// Bloquer/Débloquer un utilisateur
// ---------------------
const blockUser = asyncHandler(async(req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) {
        return res.status(404).json({ error: true, message: "Utilisateur introuvable" });
    }

    const newStatus = !user.isLocked;
    await User.findByIdAndUpdate(req.params.id, { isLocked: newStatus }, { new: true });

    res.status(200).json({
        error: false,
        message: newStatus ?
            "Le compte utilisateur a été bloqué" : "Le compte utilisateur a été débloqué"
    });
});

module.exports = {
    validateAddUser,
    addUser,
    getAllUsers,
    getUser,
    profile,
    blockUser
};