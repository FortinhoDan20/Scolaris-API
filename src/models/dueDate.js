const mongoose = require('mongoose')


const dueDateSchema = new mongoose.Schema({
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true,
      },
    schoolYear: { type: mongoose.Schema.Types.ObjectId, ref: "Year" },
    dueDate: { type: Date, required: true}

}, { timestamps: true })

const PaymentMvt = mongoose.model('PaymentMvt', dueDateSchema)
module.exports = PaymentMvt