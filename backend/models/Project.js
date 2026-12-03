const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  paintedImage: { type: String, required: true },
  selectedColor: { type: String, required: true },
  opacity: { type: Number, default: 0.65 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);