const Option = require('../models/option')





const addOption = asyncHandler(async(req, res) => {

    try {

        const option = new Option({ ...req.body, school: req.params.id})

        await option.save()

        res.status(201).json({
            error: false,
            message: "successful added classroom",
            option
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})


const getAllOptions = asyncHandler(async(req, res)  => {
    try {
        const options = await Option.find({ school: req.params.id })

        res.status(200).json({
            error: false,
            options
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getOption= asyncHandler(async(req, res) => {
    try {
        const Option = await Option.findById(req.params.id)

        res.status(200).json({
            error: false,
            option
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})




module.exports = { addOption, getAllOptions, getOption }


