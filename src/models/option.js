const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema(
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
    optionName: { type: String, uppercase: true, required: true },
    slug: { type: String, uppercase: true, required: true },

  },
  { timestamps: true }
);

const Options = mongoose.model("Options", optionSchema);
module.exports = Options;
