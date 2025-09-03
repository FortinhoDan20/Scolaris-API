const mongoose = require('mongoose')


const accountSchema = new mongoose.Schema({

    username : { type: String, required: true},
    password: { type: String, required: true},
    role: { type: String, required: true, enum : ["promoter", "secretary", "cashier"]},
    promoter: { type: mongoose.Schema.Types.ObjectId, ref: "Promoter"},
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    school: { type: mongoose.Schema.Types.ObjectId, ref: "School"},
    isPromoter : { type: Boolean, default: false},
    firstConnected: { type: Boolean, default: true},
    isLocked: { type: Boolean, default: false}
    
}, { timestamps : true})

const Account = mongoose.model('Account', accountSchema)
module.exports = Account