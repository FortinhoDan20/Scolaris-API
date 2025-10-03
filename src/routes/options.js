const express = require('express');
const router = express.Router();
const { addOption, getAllOptions, getOption, allOptions, updateOption, deleteOption } = require('../controllers/option')
// Middleware d’authentification si tu en as un
const { protect } = require('../middlewares/authMiddleware')

// Routes
router.post('/school/:id/add', protect, addOption);
router.get('/school/:id/all', protect, getAllOptions);
router.get('/my-options', protect, allOptions);
router.get('/option/:id', protect, getOption);
router.put('/option/:id', protect, updateOption);
router.delete('/option/:id', protect, deleteOption);

module.exports = router;
