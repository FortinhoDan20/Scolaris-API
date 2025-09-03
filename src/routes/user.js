const express = require('express')
const { addUser, getAllUsers, getUser, validateAddUser } = require('../controllers/user')
const validate = require('../middlewares/validateMiddleware')
const router = new express.Router()


router.post('/add/:id', validateAddUser, validate, addUser)

router.get('/all/:id', getAllUsers)

router.get('/:id', getUser)

module.exports = router