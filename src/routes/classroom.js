const express = require('express')
const { addClassroom, getAllClassrooms, getClassroom, getCycleClassrooms } = require('../controllers/classroom')
const { auth } = require('../middlewares/authMiddleware')
const router = new express.Router()



router.post('/school/:id/add/', addClassroom)

router.get('/school/:id/all/', getAllClassrooms)

router.get('/school/:id/', getClassroom)

router.post('school/:id/', auth, getCycleClassrooms )


module.exports = router