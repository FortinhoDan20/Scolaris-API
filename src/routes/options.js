const express = require('express')
const { addOption, getAllOptions, getOption, allOptions } = require('../controllers/option')
const { auth } = require('../middlewares/authMiddleware')
const router = new express.Router()

router.post('/add/:id', addOption)

router.get('/all', getAllOptions)

router.get('/all-options', auth, allOptions )

router.get('/:id', getOption)


module.exports = router