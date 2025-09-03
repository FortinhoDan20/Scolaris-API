const Rate = require('../models/rate')
const asyncHandler = require('express-async-handler')


const addRate = asyncHandler(async(req, res) => {

    try {
        const rate = new Rate(req.body)

        await rate.save()

        res.status(201).json({
            error: false,
            message: "successful added rate",
            rate
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const updateRate = asyncHandler(async(req, res) => {

    try {
        const rate = await Rate.findByIdAndUpdate(req.params.id, req.body, { new: true })

        res.status(201).json({
            error: false,
            message: "successful updated rate",
            rate
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})
const getRate = asyncHandler(async(req, res) => {

    try {
        const rate = await Rate.find()

        res.status(201).json({
            error: false,
            rate
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

module.exports = { addRate, updateRate, getRate }