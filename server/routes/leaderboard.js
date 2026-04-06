const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   GET api/leaderboard
// @desc    Get top users by score
// @access  Public
router.get('/', async (req, res) => {
    try {
        const topUsers = await User.find().sort({ score: -1 }).limit(10).select('username score');
        res.json(topUsers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
