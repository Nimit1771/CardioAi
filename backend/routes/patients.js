// const express = require('express');
// const auth = require('../middleware/auth');
// const Patient = require('../models/Patient');

// const router = express.Router();

// // Create patient
// router.post('/', auth, async (req, res) => {
//   try {
//     const p = new Patient({ userId: req.user.id, ...req.body });
//     await p.save();
//     res.json(p);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// });

// // List patients for the logged-in user
// router.get('/', auth, async (req, res) => {
//   try {
//     const patients = await Patient.find({ userId: req.user.id }).sort({ createdAt: -1 });
//     res.json(patients);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

// create
router.post('/', async (req, res) => {
  const p = await Patient.create(req.body);
  res.json(p);
});

// list
router.get('/', async (req, res) => {
  const list = await Patient.find().sort({ createdAt: -1 });
  res.json(list);
});

// get
router.get('/:id', async (req, res) => {
  const p = await Patient.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

// update
router.put('/:id', async (req, res) => {
  const p = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

// delete
router.delete('/:id', async (req,res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;

