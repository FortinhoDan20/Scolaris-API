const express = require('express');
const {
    addPromoter,
    getAllPromoters,
    getPromoter,
    updatePromoter
} = require('../controllers/promoter');
const { auth } = require('../middlewares/authMiddleware');

const router = express.Router();

// Ajouter un promoteur (protégé, admin)
router.post(
    '/add',
    addPromoter
);

// Récupérer tous les promoteurs (protégé)
router.get(
    '/all',
    auth,
    getAllPromoters
);

// Récupérer un promoteur par ID (protégé)
router.get(
    '/:id',
    auth,
    getPromoter
);

// Mettre à jour un promoteur (protégé, admin)
router.patch(
    '/:id',
    auth,
    updatePromoter
);

module.exports = router;