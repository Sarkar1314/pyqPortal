const mongoose = require('mongoose');

const pyqSchema = new mongoose.Schema({
  exam: {
    type: String,
    required: true,
    enum: ['JEE', 'CET', 'NEET', 'GATE', 'CAT', 'Other']
  },
  subject: {
    type: String,
    required: true,
    enum: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Other']
  },
  year: {
    type: Number,
    required: true,
    min: 1990,
    max: new Date().getFullYear()
  },
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  uploadDate: {
    type: Date,
    default: Date.now
  }
});

// Create compound index for efficient searching
pyqSchema.index({ exam: 1, subject: 1, year: 1 });

module.exports = mongoose.model('Pyq', pyqSchema);
