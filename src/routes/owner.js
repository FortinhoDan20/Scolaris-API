const express = require('express')
const { addOwner, loginOwner, getAllOwners, getOwner, profile, blockOwner } = require('../controllers/Owner')
const router = new express.Router()



router.post('/add', addOwner)

router.post('/login', loginOwner)

router.get('/', getAllOwners)

router.get('/:id', getOwner),

router.get('/profile', profile)

router.patch('/toggle/:id', blockOwner)




module.exports = router