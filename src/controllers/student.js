const Student = require('../models/student');
const Register = require('../models/registration');
const asyncHandler = require('express-async-handler');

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

module.exports = { addStudent };
