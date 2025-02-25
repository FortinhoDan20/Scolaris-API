const express = require('express')
const { addUser, getAllUsers, getUser } = require('../controllers/user')
const router = new express.Router()


router.post('/add', addUser)

router.get('/all', getAllUsers)

router.get('/:id', getUser)

module.exports = router