const Year = require('../models/year')
const asyncHandler = require('express-async-handler')




const addYear = asyncHandler(async(req, res) => {

    try {
        const year = new Year(req.body)

        await year.save()

        res.status(201).json({
            error: false,
            year
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})

const getAllYears = asyncHandler(async(req, res)  => {

    try {
        const years = await Year.find().sort({ createdAt: -1 })

        res.status(200).json({
            error: false,
            years
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})


module.exports = { addYear, getAllYears }