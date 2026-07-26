const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import your routes
const clinicRoutes = require('./routes/clinicRoutes'); 

// Create app FIRST
const app = express();

// THEN use middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/clinics', clinicRoutes);

// MongoDB Connection
const dbURI = 'mongodb://127.0.0.1:27017/clinicLeadGen';
mongoose.connect(dbURI)
  .then(() => console.log('✅ Successfully connected to MongoDB'))
  .catch((err) => console.error('❌ Connection error:', err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});