// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// // route imports
// const authRoutes = require('./routes/auth');
// const patientRoutes = require('./routes/patients');
// const ecgRoutes = require('./routes/ecg');
// const statsRoutes = require('./routes/stats');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // mount routes
// app.use('/api/auth', authRoutes);
// app.use('/api/patients', patientRoutes);
// app.use('/api/ecg', ecgRoutes);
// app.use('/api/stats', statsRoutes);

// const PORT = process.env.PORT || 5000;
// const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardioai';

// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     console.log('MongoDB connected');
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//   })
//   .catch((err) => {
//     console.error('DB connection error', err);
//   });
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cardio', { })
  .then(() => console.log('MongoDB connected'))
  .catch((e) => console.error('DB connection error', e));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/ecg', require('./routes/ecg'));
app.use('/api/patients', require('./routes/patients'));
app.use('/api/stats', require('./routes/stats'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port', PORT));
