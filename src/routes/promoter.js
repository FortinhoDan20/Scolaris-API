const express = require('express');
const {
    addPromoter,
    getAllPromoters,
    getPromoter,
    updatePromoter
} = require('../controllers/promoter');
const { auth, protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// Ajouter un promoteur (protégé, admin)
router.post('/add', protect, addPromoter);

// Récupérer tous les promoteurs (protégé)
router.get(
    '/all',
     protect,
    getAllPromoters
);

// Récupérer un promoteur par ID (protégé)
router.get(
    '/:id', protect,
    getPromoter
);

// Mettre à jour un promoteur (protégé, admin)
router.patch(
    '/:id',
    protect,
    updatePromoter
);

module.exports = router;