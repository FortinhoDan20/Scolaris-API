const mongoose = require('mongoose')



const schoolFeesSchema = new mongoose.Schema({
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true,
      },
      cycle: { type: mongoose.Schema.Types.ObjectId, ref: "Cycle", required: true },
      options: { type: mongoose.Schema.Types.ObjectId, ref: "Options" },
      classroom: { type: mongoose.Schema.Types.ObjectId, ref: "Classroom" },
      year: { type: mongoose.Schema.Types.ObjectId, ref: "Year" },
      fees : { type: Number, required: true },
      devise : { type: String, uppercase: true, required: true },
      typeFees: { type: String, uppercase: true, required: true }
}, { timestamps: true })

const SchoolFees = mongoose.model('SchoolFees', schoolFeesSchema)
module.exports = SchoolFees