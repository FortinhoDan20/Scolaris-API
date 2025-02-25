const Promoter = require('../models/promoter')
const Account = require('../models/account')
const School = require('../models/school')
const bcryptjs = require('bcryptjs')
const asyncHandler = require('express-async-handler')




const addPromoter = asyncHandler(async(req, res) => {

    try {

        const { username, role, address, schoolName, slug }= req.body
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(req.body.password, salt)

        const promoter = new Promoter(req.body)
        const account = new Account({ username: username, role: role,  promoter: promoter._id, isPromoter: true, password:hashedPassword})
        const school = new School({ promoter: promoter._id, schoolName: schoolName, slug: slug, address: address })

        await promoter.save()
        await account.save()
        await school.save()

        res.status(201).json({
            error: false,
            message: "successfully created",
            promoter,
            account,
            school
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getAllPromoters = asyncHandler(async(req, res)  => {
    try {
        const promoters = await Promoter.find()

        res.status(200).json({
            error: false,
            data: promoters
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getPromoter = asyncHandler(async(req, res) => {
    try {
        const promoter = await Promoter.findById(req.params.id)
        const school = await School.find({ promoter: req.params.id})

        res.status(200).json({
            error: false,
            promoter,
            school
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})

const profile = asyncHandler(async(req, res) => {
    try {
        const account  = await Account.findById(req.account._id).populate(["promoter"])

        res.status(200).json({
            error: false,
            account
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})




module.exports = { addPromoter, getAllPromoters, getPromoter, profile }


