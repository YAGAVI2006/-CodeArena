const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// @route   POST api/admin/problems
// @desc    Admin create new daily task or regular problem
// @access  Private/Admin
router.post('/problems', [auth, role(['admin'])], async (req, res) => {
  const { title, description, difficulty, isDailyTask, testCases } = req.body;

  try {
    const newProblem = new Problem({
      title,
      description,
      difficulty,
      isDailyTask: isDailyTask || false,
      testCases
    });

    const problem = await newProblem.save();
    res.json(problem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
