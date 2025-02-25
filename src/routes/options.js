const express = require('express')
const { addOption, getAllOptions, getOption } = require('../controllers/option')
const router = new express.Router()

router.post('/add', addOption)

router.get('/all', getAllOptions)

router.get('/:id', getOption)


module.exports = router