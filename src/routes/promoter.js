const express = require('express')
const { addPromoter, getAllPromoters, getPromoter } = require('../controllers/promoter')
const router = new express.Router()


router.post('/add', addPromoter)

router.get('/all', getAllPromoters)

router.get('/:id', getPromoter)



module.exports = router