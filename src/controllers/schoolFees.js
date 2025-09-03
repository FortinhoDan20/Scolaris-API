const asyncHandler = require('express-async-handler')
const SchoolFees = require('../models/schoolFees')


const addSchoolFees = asyncHandler(async(req, res) => {

    try {

        const fees = new SchoolFees({ ...req.body, school: req.user.school })

        await fees.save()

        res.status(201).json({
            error: false,
            message: "Enregistement avec succès ",
            fees
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getAllFrees = asyncHandler(async(req, res)  => {
    try {
        const fees = await SchoolFees.find({ school: req.user.school }).populate(['school', 'cycle', 'options', 'classroom', 'year'])

        res.status(200).json({
            error: false,
            fees
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const filterFrees = asyncHandler(async(req, res)  => {
    try {
        const schoolFrees = await SchoolFrees.find({ school: req.user.school, label: req.body.label,  }).populate(['school', 'cycle', 'options', 'classroom'])

        res.status(200).json({
            error: false,
            schoolFrees
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

module.exports = { addSchoolFees,  getAllFrees }