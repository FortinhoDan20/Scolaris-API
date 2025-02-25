const express = require('express')
const { addClassroom, getAllClassrooms, getClassroom } = require('../controllers/classroom')
const router = new express.Router()



router.post('/add', addClassroom)

router.get('/all', getAllClassrooms)

router.get('/:id', getClassroom)


module.exports = router