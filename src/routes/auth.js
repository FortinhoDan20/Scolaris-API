const express = require('express')
const { login, toggleAccount, me } = require('../controllers/auth')
const { auth } = require('../middlewares/authMiddleware')
const checkDB = require('../middlewares/checkDB')
const router = new express.Router()




router.post('/login', checkDB, login)

router.patch('/toggle/user/:id', checkDB, auth, toggleAccount )

router.get('/me', checkDB, auth, me)





module.exports = router