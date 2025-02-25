const mongoose = require('mongoose')


const ownerSchema = new mongoose.Schema({

    name: { type:String, uppercase: true, required: true },
    username : { type: String, required: true},
    password: { type: String, required: true},
    role: { type: String, required: true, enum : ["admin", "user"]},
    isAdmin : { type: Boolean, default: false},
    firstConnected: { type: Boolean, default: true},
    isLocked: { type: Boolean, default: false}
    
}, { timestamps : true})

const Owner = mongoose.model('Owner', ownerSchema)
module.exports = Owner