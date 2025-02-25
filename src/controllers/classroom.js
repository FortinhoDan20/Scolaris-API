const Classroom = require('../models/classroom')





const addClassroom = asyncHandler(async(req, res) => {

    try {

        const classroom = new Classroom({ ...req.body, school: req.params.id})

        await classroom.save()

        res.status(201).json({
            error: false,
            message: "successful added classroom",
            classroom
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})


const getAllClassrooms = asyncHandler(async(req, res)  => {
    try {
        const classrooms = await Classroom.find({ school: req.params.id })

        res.status(200).json({
            error: false,
            classrooms
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
          });
    }
})

const getClassroom= asyncHandler(async(req, res) => {
    try {
        const classroom = await Classroom.findById(req.params.id)

        res.status(200).json({
            error: false,
            classroom
        })
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message
        })
    }
})




module.exports = { addClassroom, getAllClassrooms, getClassroom }


