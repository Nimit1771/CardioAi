// const express = require('express');
// const auth = require('../middleware/auth');
// const Patient = require('../models/Patient');

// const router = express.Router();

// // Return count of patients for the logged in user
// router.get('/patient-count', auth, async (req, res) => {
//   try {
//     const count = await Patient.countDocuments({ userId: req.user.id });
//     res.json({ patientCount: count });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Server error');
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

router.get('/patient-count', async (req, res) => {
  const count = await Patient.countDocuments();
  res.json({ patientCount: count });
});

module.exports = router;

