const express = require('express')
const { addRate, updateRate, getRate } = require('../controllers/rate')
const router = new express.Router()


router.post('/add', addRate)

router.patch('/:id', updateRate)

router.get("/", getRate)


module.exports = router