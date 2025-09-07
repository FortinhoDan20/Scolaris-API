const express = require('express')
const { addOwner, loginOwner, getAllOwners, getOwner, profile, blockOwner, fetchAllOwners, updateOwner } = require('../controllers/Owner')
const verifyRole = require('../middlewares/verifyRole')
const { auth, protect } = require('../middlewares/authMiddleware')
const router = new express.Router()



router.post('/add', addOwner)

router.post('/login', loginOwner)

//GET /owners?search=dupont&page=1&limit=5
//GET /owners?search=dupont&role=admin&page=1&limit=10

router.get('/', protect, getAllOwners)

router.get('/all', fetchAllOwners)

router.get('/:id', getOwner)

router.get('/profile', profile)

router.patch("/:id", updateOwner);

router.patch('/toggle/:id', protect, verifyRole('admin'), blockOwner)



module.exports = router