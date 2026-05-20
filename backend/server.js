require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/drugs', require('./routes/drugs'));
app.use('/api/manufacturers', require('./routes/manufacturers'));
app.use('/api/formulas', require('./routes/formulas'));
app.use('/api/compositions', require('./routes/compositions'));
app.use('/api/products', require('./routes/products'));
app.use('/api/batches', require('./routes/batches'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/stock', require('./routes/stock'));
app.use('/api/patients', require('./routes/patients'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/prescriptions', require('./routes/prescriptions'));
app.use('/api/prescription-items', require('./routes/prescriptionItems'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Medicine API running on http://localhost:${PORT}`);
});
