const express = require('express')
const { auth } = require('../middlewares/authMiddleware')
const {addSchoolFees, getAllFrees,  } = require('../controllers/schoolFees')
const router = new express.Router()



router.post('/add', auth, addSchoolFees)

router.get('/', auth, getAllFrees)


module.exports = router