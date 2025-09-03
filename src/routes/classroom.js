const express = require('express')
const { addClassroom, getAllClassrooms, getClassroom, getCycleClassrooms } = require('../controllers/classroom')
const { auth } = require('../middlewares/authMiddleware')
const router = new express.Router()



router.post('/add/:id', addClassroom)

router.get('/all/:id', getAllClassrooms)

router.get('/:id', getClassroom)

router.post('/', auth, getCycleClassrooms )


module.exports = router