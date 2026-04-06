const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true, // e.g., 'python', 'c', 'java'
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Compilation Error', 'Runtime Error'],
    default: 'Pending',
  },
  score: {
    type: Number,
    default: 0
  },
  verifiedByAdvisor: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
