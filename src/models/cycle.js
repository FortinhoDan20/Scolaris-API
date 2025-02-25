const mongoose = require('mongoose')

const cycleSchema = new mongoose.Schema({

    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true
    },
    name: { type:String, uppercase: true, required: true },
    slug: { type:String, uppercase: true, required: true },

}, { timestamps: true})

const Cycle = mongoose.model('Cycle', cycleSchema)
module.exports = Cycle