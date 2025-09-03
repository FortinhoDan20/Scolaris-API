const Cycle = require('../models/cycle')

const asyncHandler = require('express-async-handler')




const addCycle = asyncHandler(async(req, res) => {

    try {

        const cycle = new Cycle({ ...req.body, school: req.params.id})

        await cycle.save()

        res.status(201).json({
            error: false,
            message: "successful added cycle",
            cycle
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})


const getAllCycles = asyncHandler(async(req, res)  => {
    try {
        const cycle = await Cycle.find({ school: req.params.id })

        res.status(200).json({
            error: false,
            cycle
          
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const allCycles = asyncHandler(async(req, res)  => {
    try {
        const cycle = await Cycle.find({ school: req.user.school })

        res.status(200).json({
            error: false,
            cycle
          
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getCycle= asyncHandler(async(req, res) => {
    try {
        const cycle = await Cycle.findOne({_id: req.body.cycle, school: req.params.id })

        res.status(200).json({
            error: false,
            cycle
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})






module.exports = { addCycle, getAllCycles, allCycles, getCycle }


