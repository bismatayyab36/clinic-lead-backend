const mongoose = require('mongoose');

const clinicSchema = new mongoose.Schema({
  clinicName: { type: String, required: true },
  clinicType: { type: String, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },
  fullAddress: { type: String, required: true },
  phoneNumber: { type: String, required: true }, // Verified phone number
  email: { type: String },
  websiteAvailable: { type: Boolean },
  websiteURL: { type: String },
  doctorOwnerName: { type: String },
  socialMediaLinks: { 
    instagram: String, 
    facebook: String 
  },
  appointmentMethod: { type: String, required: true },
  automationStatus: { type: String, required: true }, // Manual, Semi-Automated, or Automated
  googleRating: { type: Number },
  reviewsCount: { type: Number },
  leadPriority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  callStatus: { type: String, default: 'New' },
  followUpDate: { type: Date },
  notes: { type: String, required: true }
}, { timestamps: true }); // Adds 'createdAt' and 'updatedAt' fields automatically

module.exports = mongoose.model('Clinic', clinicSchema);