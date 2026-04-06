const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// Middleware to ensure user is advisor
const advisorAuth = [auth, role(['advisor'])];

// @route   GET api/advisor/submissions
// @desc    Get all submissions for daily tasks
// @access  Private/Advisor
router.get('/submissions', advisorAuth, async (req, res) => {
  try {
    const submissions = await Submission.find()
        .populate('user', 'username email')
        .populate({
            path: 'problem',
            match: { isDailyTask: true },
            select: 'title isDailyTask difficulty'
        })
        .sort({ createdAt: -1 });
    
    // Filter out submissions where the problem wasn't a daily task (because of the match in populate)
    const dailySubmissions = submissions.filter(s => s.problem !== null);
    res.json(dailySubmissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/advisor/verify/:id
// @desc    Verify a submission
// @access  Private/Advisor
router.put('/verify/:id', advisorAuth, async (req, res) => {
    try {
        let submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });

        submission.verifiedByAdvisor = true;
        await submission.save();

        res.json(submission);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
