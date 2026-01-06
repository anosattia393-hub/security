const mongoose = require('mongoose');

module.exports = mongoose.model(
  'Log',
  new mongoose.Schema({
    type: String,
    user: String,
    action: String,
    date: {
      type: Date,
      default: Date.now
    }
  })
);
