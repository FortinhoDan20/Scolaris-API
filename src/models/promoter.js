const mongoose = require('mongoose')


const promoterSchema = new mongoose.Schema({

    name: { type:String, uppercase: true, required: true },
    lastname : { type: String, uppercase: true, required: true},
    firstname : { type: String, uppercase: true, required: true},
    sex : { type: String, uppercase: true, required: true},
    phone : { type: String },
    email : { type: String },
  
}, { timestamps : true})

const Promoter = mongoose.model('Promoter', promoterSchema)
module.exports = Promoter