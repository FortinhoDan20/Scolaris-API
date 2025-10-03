const mongoose = require('mongoose');

const promoterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Le nom est requis"],
        trim: true,
        uppercase: true,
    },
    lastname: {
        type: String,
        required: [true, "Le nom de famille est requis"],
        trim: true,
        uppercase: true,
    },
    firstname: {
        type: String,
        required: [true, "Le prénom est requis"],
        trim: true,
        uppercase: true,
    },
    gender: {
        type: String,
        required: [true, "Le sexe est requis"],
        enum: {
            values: ["M", "F"],
            message: "Le sexe doit être 'M' ou 'F'"
        },
        uppercase: true,
    },
    phone: {
        type: String,
        trim: true,
        unique: true, // index unique automatique
        sparse: true, // permet les valeurs null
        match: [/^\+?[0-9]{6,15}$/, "Numéro de téléphone invalide"],
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        unique: true, // index unique automatique
        sparse: true, // permet les valeurs null
        match: [/^\S+@\S+\.\S+$/, "Adresse email invalide"],
    }
}, { timestamps: true });



const Promoter = mongoose.model('Promoter', promoterSchema);

module.exports = Promoter;