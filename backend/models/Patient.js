const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
