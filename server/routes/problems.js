const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');

// @route   GET api/problems
// @desc    Get all problems
// @access  Public
router.get('/', async (req, res) => {
  try {
    const problems = await Problem.find().select('-testCases.expectedOutput -testCases.isHidden'); // Don't send hidden test cases outputs
    res.json(problems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/problems/:id
// @desc    Get problem by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id).select('-testCases.expectedOutput -testCases.isHidden');
    if (!problem) {
      return res.status(404).json({ msg: 'Problem not found' });
    }
    res.json(problem);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Problem not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/problems
// @desc    Create a problem (Admin only ideally, but keeping open for ease)
// @access  Public
router.post('/', async (req, res) => {
  const { title, description, difficulty, testCases } = req.body;

  try {
    const newProblem = new Problem({
      title,
      description,
      difficulty,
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
