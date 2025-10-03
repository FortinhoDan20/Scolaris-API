const Option = require('../models/option');
const asyncHandler = require('express-async-handler');

// Ajouter une option à une école (via son ID)
const addOption = asyncHandler(async (req, res) => {
    try {
        const { name, cycle } = req.body;

        if (!name || !cycle) {
            return res.status(400).json({
                error: true,
                message: "Le nom et le cycle sont requis."
            });
        }

        const option = new Option({ ...req.body, school: req.params.id });
        await option.save();

        res.status(201).json({
            error: false,
            message: "Option enregistrée avec succès",
            option
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

// Récupérer toutes les options d'une école par son ID
const getAllOptions = asyncHandler(async (req, res) => {
    try {
        const options = await Option.find({ school: req.params.id }).populate("cycle", "name");

        res.status(200).json({
            error: false,
            options
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

// Récupérer toutes les options de l'école de l'utilisateur connecté
const allOptions = asyncHandler(async (req, res) => {
    try {
        const options = await Option.find({ school: req.user.school });

        res.status(200).json({
            error: false,
            options
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

// Récupérer une option spécifique par son ID
const getOption = asyncHandler(async (req, res) => {
    try {
        const option = await Option.findById(req.params.id);

        if (!option) {
            return res.status(404).json({
                error: true,
                message: "Option non trouvée"
            });
        }

        res.status(200).json({
            error: false,
            option
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

// Mettre à jour une option par son ID
const updateOption = asyncHandler(async (req, res) => {
    try {
        const option = await Option.findById(req.params.id);

        if (!option) {
            return res.status(404).json({
                error: true,
                message: "Option non trouvée"
            });
        }

        // Mise à jour manuelle des champs
        option.name = req.body.name || option.name;
        option.cycle = req.body.cycle || option.cycle;

        await option.save();

        res.status(200).json({
            error: false,
            message: "Option mise à jour avec succès",
            option
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

// Supprimer une option par son ID
const deleteOption = asyncHandler(async (req, res) => {
    try {
        const option = await Option.findById(req.params.id);

        if (!option) {
            return res.status(404).json({
                error: true,
                message: "Option non trouvée"
            });
        }

        await option.remove();

        res.status(200).json({
            error: false,
            message: "Option supprimée avec succès"
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});

module.exports = {
 addOption,
 getAllOptions,
 allOptions,
 getOption,
 updateOption,
 deleteOption
};
