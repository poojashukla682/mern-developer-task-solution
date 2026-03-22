const mongoose = require('mongoose');

const flowRunSchema = new mongoose.Schema({
  prompt: {
    type: String,
    required: true,
  },
  aiResponse: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('FlowRun', flowRunSchema);
