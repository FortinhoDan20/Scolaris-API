const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        default: null
    },
    action: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    ip: {
        type: String,
        default: null
    },
    targetModel: String, // ex: "Promoter"
    targetId: mongoose.Schema.Types.ObjectId,
    changes: Object, // Différences ou données modifiées
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);