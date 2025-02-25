const express = require('express')
const { addCycle, getAllCycles, getCycle } = require('../controllers/cycle')
const router = new express.Router()


router.post('/add', addCycle)

router.get('/all', getAllCycles)

router.get('/:id', getCycle)


module.exports = router