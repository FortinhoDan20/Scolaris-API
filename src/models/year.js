const mongoose = require("mongoose");

const yearSchema = new mongoose.Schema(
  {
  
    schoolYear: { type: String, required: true }

  },
  { timestamps: true }
);

const Year = mongoose.model("Year", yearSchema);
module.exports = Year;
