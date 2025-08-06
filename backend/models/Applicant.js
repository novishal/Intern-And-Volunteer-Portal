const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    contact: { type: String, required: true },
    role: { type: String, enum: ['intern', 'volunteer'], required: true },
    message: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Applicant', applicantSchema);
