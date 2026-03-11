const mongoose = require('mongoose');

const DataSchema = new mongoose.Schema({
  value: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Data', DataSchema);
