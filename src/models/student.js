const mongoose = require('mongoose')


const studentSchema = new mongoose.Schema({

     school: { type: mongoose.Schema.Types.ObjectId, ref: "School", required: true},
     firstname: { type:String, uppercase: true, required: true },
     name: { type:String, uppercase: true, required: true },
     lastname : { type:String, uppercase: true, required: true },
     sex: { type:String, uppercase: true, required: true , enum : ["M", "F"]},
     birthday : { type:Date, required: true },
     birthPlace: { type:String, uppercase: true, required: true },
     province: { type:String, uppercase: true, required: true },
     address: { type:String, uppercase: true, required: true },
     fatherName: { type:String, uppercase: true, required: true },
     motherName : { type:String, uppercase: true, required: true },
     parentPhone: { type:String,  required: true },


}, { timestamps: true })

const Student = mongoose.model('Student', studentSchema)
module.exports = Student