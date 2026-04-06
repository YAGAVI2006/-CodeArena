const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy'
  },
  isDailyTask: {
    type: Boolean,
    default: false
  },
  testCases: [
    {
      input: { type: String, required: false },
      expectedOutput: { type: String, required: true },
      isHidden: { type: Boolean, default: false }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);
