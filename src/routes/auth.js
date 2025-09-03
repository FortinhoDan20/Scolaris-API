const express = require('express')
const { login, toggleAccount, me } = require('../controllers/auth')
const { auth } = require('../middlewares/authMiddleware')
const router = new express.Router()




router.post('/login', login)

router.patch('/toggle/user/:id', auth, toggleAccount )

router.get('/me', auth, me)





module.exports = router