const express = require('express')
const { addCycle, getAllCycles, getCycle, allCycles } = require('../controllers/cycle')
const { auth } = require('../middlewares/authMiddleware')
const router = new express.Router()


router.post('/add/:id', addCycle)

router.post('/single/:id', getCycle)

router.get('/all/:id', getAllCycles)

router.get('/all-cycles/', auth, allCycles)



module.exports = router