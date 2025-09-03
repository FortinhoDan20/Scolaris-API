const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({

    name: { type:String, uppercase: true, required: true },
    lastname : { type: String, uppercase: true, required: true},
    firstname : { type: String, uppercase: true, required: true},
    school: { type: mongoose.Schema.Types.ObjectId, ref: "School", required: true },
    sex : { type: String, uppercase: true, required: true},
    phone : { type: String },
    email : { type: String }
  
}, { timestamps : true})

const User = mongoose.model('User', userSchema)
module.exports = User