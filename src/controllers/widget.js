const School = require('../models/school');
const Student = require('../models/student');
const Registrer = require('../models/registration');
const Year = require('../models/year')

// Fonction pour obtenir l'année scolaire actuelle (ex: "2024-2025")
function getCurrentSchoolYear() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth(); // 0 = Janvier, 8 = Septembre

    let startYear, endYear;

    if (currentMonth >= 8) { 
        // Septembre (8) à Décembre
        startYear = currentYear;
        endYear = currentYear + 1;
    } else { 
        // Janvier à Août
        startYear = currentYear - 1;
        endYear = currentYear;
    }

    return `${startYear}-${endYear}`;
}

async function getSchoolStatistics() {
    try {
        // Nombre d'écoles
        const schoolCount = await School.countDocuments();

        // Effectif total d'élèves
        const totalStudents = await Student.countDocuments();

        // Année scolaire en cours
        const currentSchoolYear = getCurrentSchoolYear();
        const year = await Year.findOne({ schoolYear:currentSchoolYear })
        // Nombre d'élèves inscrits pour l'année scolaire en cours
        const studentsRegisteredThisYear = await Registrer.countDocuments({
            schoolYear: year._id   // ⚠️ Assure-toi que ton modèle a bien un champ "schoolYear"
        });

        return {
            schoolCount,
            totalStudents,
            studentsRegisteredThisYear,
            currentSchoolYear
        };
    } catch (err) {
        console.error("Erreur lors de la récupération des statistiques", err);
        throw err;
    }
}

module.exports = { getSchoolStatistics };
