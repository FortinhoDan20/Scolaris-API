const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: [true, "L'école est obligatoire"]
    },
    cycle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cycle",
        required: [true, "Le cycle est obligatoire"]
    },
    options: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Options"
    },
    classroom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Classroom"
    },
    schoolYear: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Year"
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: [true, "L'étudiant est obligatoire"]
    },
    byMonthly: {
        type: Boolean,
        default: false
    },
    bySlice: {
        type: Boolean,
        default: false
    },
}, {
    timestamps: true,
    versionKey: false
});

// Index pour accélérer les recherches fréquentes
registrationSchema.index({ school: 1, cycle: 1, student: 1 });

// Méthodes d'instance utiles
registrationSchema.methods.isMonthly = function() {
    return this.byMonthly;
};

registrationSchema.methods.isSlice = function() {
    return this.bySlice;
};

// Population automatique pour certaines requêtes
registrationSchema.pre(/^find/, function(next) {
    this.populate('school', 'name')
        .populate('cycle', 'name')
        .populate('student', 'firstname lastname')
        .populate('classroom', 'name');
    next();
});

const Registration = mongoose.model('Registration', registrationSchema);
module.exports = Registration;