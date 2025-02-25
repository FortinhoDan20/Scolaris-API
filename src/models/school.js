const mongoose = require('mongoose')

const schoolSchema = new mongoose.Schema({

    promoter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Promoter",
        required: true
    },
    schoolName: { type:String, uppercase: true, required: true },
    slug: { type:String, uppercase: true, required: true },
    address: { type:String, uppercase: true, required: true },
    isLocked: { type: Boolean, default: false}

}, { timestamps: true})

const School = mongoose.model('School', schoolSchema)
module.exports = School