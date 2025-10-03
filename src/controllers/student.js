const Student = require('../models/student');
const Register = require('../models/registration');
const Cycle = require('../models/cycle')
const Year = require('../models/year')
const asyncHandler = require('express-async-handler');

function getCurrentSchoolYear() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth(); // 0 = Janvier, 8 = Septembre

    let startYear, endYear;

    if (currentMonth >= 7) { 
        // Août (7) à Décembre
        startYear = currentYear;
        endYear = currentYear + 1;
    } else { 
        // Janvier à Juillet
        startYear = currentYear - 1;
        endYear = currentYear;
    }

    return `${startYear}-${endYear}`;
}

const addStudent = asyncHandler(async (req, res) => {
  try {
    // Création de l'élève
    const student = new Student({ ...req.body, school: req.user.school });
    await student.save();

    // Vérification du mode de paiement choisi
    let paymentMode = null;
    if (req.body.byMonthly) paymentMode = "monthly";
    else if (req.body.bySlice) paymentMode = "slice";

    if (!paymentMode) {
      return res.status(400).json({
        error: true,
        message: "Vous devez choisir un mode de paiement : mensuel ou par tranche."
      });
    }

    
    // Création de l'inscription
    const register = new Register({
      ...req.body,
      school: req.user.school,
      paymentMode
    });

    await register.save();

    console.log("Student saved:", student);
    console.log("Register saved:", register);

    res.status(201).json({
      error: false,
      message: "Student and registration added successfully",
      student,
      register
    });

  } catch (e) {
    res.status(500).json({
      error: true,
      message: e.message
    });
  }
});

const getAllStudentsCount = asyncHandler(async(req, res) => {

    const elevesParAn = await Student.aggregate([])
} )


module.exports = { addStudent };
