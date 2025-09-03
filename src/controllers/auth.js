const asyncHandler = require('express-async-handler');
const Account = require('../models/account');
const School = require('../models/school');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const logActivity = require('../utils/logActivity');

const login = asyncHandler(async(req, res) => {
    const { username, password } = req.body;
    const ip = req.ip || req.connection.remoteAddress;

    const user = await Account.findOne({ username })
        .select('+password')
        .populate(['user', 'promoter']);

    if (!user || !(await bcryptjs.compare(password, user.password))) {
        await logActivity({
            action: "LOGIN_FAILED",
            description: `Tentative de connexion échouée pour ${username}`,
            ip
        });

        return res.status(401).json({
            error: true,
            message: "Vos identifiants sont erronés"
        });
    }

    const school = await School.findById(user.school);
    if (school?.isLocked) {
        await logActivity({
            userId: user._id,
            action: "LOGIN_DENIED",
            description: "École bloquée",
            ip
        });

        return res.status(403).json({
            error: true,
            message: "L'école a été bloquée. Veuillez contacter l'administrateur"
        });
    }

    if (user.isLocked) {
        await logActivity({
            userId: user._id,
            action: "LOGIN_DENIED",
            description: "Compte utilisateur bloqué",
            ip
        });

        return res.status(403).json({
            error: true,
            message: "Vous n'êtes pas autorisé à accéder à l'application. Veuillez contacter l'administrateur"
        });
    }

    const token = generateToken(user._id);

    await logActivity({
        userId: user._id,
        action: "LOGIN_SUCCESS",
        description: "Connexion réussie",
        ip
    });

    res.status(200).json({
        error: false,
        message: "Connexion réussie",
        user: await Account.findById(user._id).select('-password').populate(['user', 'promoter']),
        token
    });
});

const toggleAccount = asyncHandler(async(req, res) => {
    const account = await Account.findById(req.params.id);
    const ip = req.ip || req.connection.remoteAddress;

    if (!account) {
        return res.status(404).json({ error: true, message: "Compte introuvable" });
    }

    account.isLocked = !account.isLocked;
    await account.save();

    await logActivity({
        userId: account._id,
        action: account.isLocked ? "ACCOUNT_LOCKED" : "ACCOUNT_UNLOCKED",
        description: account.isLocked ?
            "Compte utilisateur bloqué" : "Compte utilisateur débloqué",
        ip
    });

    res.status(200).json({
        error: false,
        message: account.isLocked ?
            "Le compte de l'utilisateur a été bloqué" : "Le compte de l'utilisateur a été débloqué"
    });
});

const me = asyncHandler(async(req, res) => {
    const ip = req.ip || req.connection.remoteAddress;

    const user = await Account.findById(req.user._id)
        .select('-password')
        .populate(['user', 'promoter']);

    await logActivity({
        userId: req.user._id,
        action: "VIEW_PROFILE",
        description: "Consultation des informations de l'utilisateur",
        ip
    });

    res.status(200).json({
        error: false,
        user
    });
});

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

module.exports = { login, toggleAccount, me };