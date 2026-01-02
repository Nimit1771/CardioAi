const mongoose = require('mongoose');

const ECGSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  timestamp: { type: Date, default: Date.now },
  durationSeconds: { type: Number },
  samplingRate: { type: Number },
  samples: { type: [Number], default: [] },
  metadata: { type: Object, default: {} },
  mlResult: { type: Object, default: null }
}, { timestamps: true });

module.exports = mongoose.model('ECGRecord', ECGSchema);
