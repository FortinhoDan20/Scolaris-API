const mongoose = require('mongoose')


const ownerSchema = new mongoose.Schema({

    name: { type: String, uppercase: true, required: true },
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    isLocked: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ['admin', 'operateur'], // Rôles disponibles
        default: 'operateur' // Par défaut, rôle "operateur"
    },
    firstConnected: { type: Boolean, default: true },

}, { timestamps: true })

const Owner = mongoose.model('Owner', ownerSchema)
module.exports = Owner