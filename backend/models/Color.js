const mongoose = require('mongoose');

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true },
  brand: { type: String, default: 'Asian Paints' },
  finish: { type: String, default: 'Matte' },
  category: { type: String, default: 'Living Room' }
});

module.exports = mongoose.model('Color', colorSchema);