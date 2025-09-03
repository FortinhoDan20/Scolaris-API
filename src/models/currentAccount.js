const mongoose = require("mongoose");

const currentAccount = new mongoose.Schema({
  register: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Registration",
    required: true,
  },
  school: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "School",
    required: true,
  },
  cycle: { type: mongoose.Schema.Types.ObjectId, ref: "Cycle", required: true },
  options: { type: mongoose.Schema.Types.ObjectId, ref: "Options" },
  classroom: { type: mongoose.Schema.Types.ObjectId, ref: "Classroom" },
  schoolYear: { type: mongoose.Schema.Types.ObjectId, ref: "Year" },
  debt: { type:Number,  required: true }
}, { timestamps: true });

const CurrentAccount = mongoose.model('CurrentAccount', currentAccount)
module.exports = CurrentAccount