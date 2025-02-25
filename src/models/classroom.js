const mongoose = require("mongoose");

const classroomSchema = new mongoose.Schema(
  {
    school: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true,
    },
    cycle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cycle",
      required: true,
    },
    options: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Options"
    },
    name: { type: String, uppercase: true, required: true },
    slug: { type: String, uppercase: true, required: true },

  },
  { timestamps: true }
);

const Classroom = mongoose.model("Classroom", classroomSchema);
module.exports = Classroom;
