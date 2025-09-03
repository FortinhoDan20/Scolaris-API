const express = require('express')
const { addYear, getAllYears } = require('../controllers/year')
const router = new express.Router()



router.post('/add', addYear)

router.get('/', getAllYears)


module.exports = router