// const express = require('express');
// const auth = require('../middleware/auth');
// const ECGRecord = require('../models/ECGrecord.js');

// const router = express.Router();

// // Post a new ECG record
// router.post('/', auth, async (req, res) => {
//   try {
//     const payload = { userId: req.user.id, ...req.body };
//     const rec = new ECGRecord(payload);
//     await rec.save();
//     res.json(rec);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// });

// // Get ECG records for a user (optional: filter by patientId)
// router.get('/', auth, async (req, res) => {
//   try {
//     const filter = { userId: req.user.id };
//     if (req.query.patientId) filter.patientId = req.query.patientId;
//     const records = await ECGRecord.find(filter).sort({ createdAt: -1 }).limit(100);
//     res.json(records);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const ECGrecord = require('../models/ECGrecord'); // ensure model exists

// create ecg record
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    // expected: { samples: [...], durationSeconds, samplingRate, patientId, notes }
    const rec = await ECGrecord.create({ ...data, createdAt: new Date() });
    res.json(rec);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list
router.get('/', async (req, res) => {
  const records = await ECGrecord.find().sort({ createdAt: -1 }).limit(100);
  res.json(records);
});

// get by id
router.get('/:id', async (req, res) => {
  const r = await ECGrecord.findById(req.params.id);
  if (!r) return res.status(404).json({ message: 'Not found' });
  res.json(r);
});

module.exports = router;
