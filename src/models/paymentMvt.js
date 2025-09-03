const mongoose = require('mongoose')


const paymentMvtSchema = new mongoose.Schema({
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true,
      },
    register: { type: mongoose.Schema.Types.ObjectId, ref: "Registration", required: true },
    year: { type:Number,  required: true },
    month:{ type:String },
    fees: { type: mongoose.Schema.Types.ObjectId, ref: "SchoolFees", },
    motif: { type: String, required: true, ref: "SchoolFees"},
    amountPaid: { type:Number,  required: true }

}, { timestamps: true })

const PaymentMvt = mongoose.model('PaymentMvt', paymentMvtSchema)
module.exports = PaymentMvt