const School = require('../models/school')
const bcryptjs = require('bcryptjs')



//Administrator  space
const addSchool = asyncHandler(async(req, res) => {

    try {

        const school = new School({ ...req.body, owner: req.params.id})

        await school.save()

        res.status(201).json({
            error: false,
            message: "successful added school",
            school
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})


const getAllSchools = asyncHandler(async(req, res)  => {
    try {
        const schools = await School.find({ isLocked: false }).populate['owner']

        res.status(200).json({
            error: false,
            schools
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getSchool= asyncHandler(async(req, res) => {
    try {
        const school = await School.findById(req.params.id).populate['owner']

        res.status(200).json({
            error: false,
            school
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})

const blockSchool = asyncHandler(async(req, res) => {
    try {
        const school = await School.findById(req.params.id)

        if(school.isLocked){

            await school.findByIdAndUpdate(req.params.id, { isLocked: false }, { new: true })

        }else{
            await school.findByIdAndUpdate(req.params.id, { isLocked: true }, { new: true })
        }
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})


//user space

module.exports = { addSchool, getAllSchools, getSchool, blockSchool }


