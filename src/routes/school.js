const express = require('express')
const { getAllSchools, getSchool } = require('../controllers/school')
const router = new express.Router()


router.get('/all', getAllSchools)

router.get('/:id', getSchool)




module.exports = router