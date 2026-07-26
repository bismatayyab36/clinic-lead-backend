const express = require('express');
const router = express.Router();
const Clinic = require('../models/Clinic');

// GET all: http://localhost:3000/api/clinics/
router.get('/', async (req, res) => {
  try {
    const clinics = await Clinic.find();
    res.json(clinics);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST add: http://localhost:3000/api/clinics/add
router.post('/add', async (req, res) => {
  try {
    const newClinic = new Clinic(req.body);
    await newClinic.save();
    res.status(201).json(newClinic);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT update: http://localhost:3000/api/clinics/update/:id
router.put('/update/:id', async (req, res) => {
  try {
    const updated = await Clinic.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE: http://localhost:3000/api/clinics/delete/:id
router.delete('/delete/:id', async (req, res) => {
  try {
    await Clinic.findByIdAndDelete(req.params.id);
    res.json({ message: "Clinic deleted successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;