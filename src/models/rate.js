const mongoose = require('mongoose')

const rateSchema = new mongoose.Schema({
    rate: Number
}, { timestamps: true}) 

const Rate = mongoose.model('Rate', rateSchema)
module.exports = Rate