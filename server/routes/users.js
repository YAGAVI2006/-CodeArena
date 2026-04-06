const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');

// @route   GET api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/users/profile
// @desc    Update user profile (bio, photo)
// @access  Private
router.put('/profile', auth, async (req, res) => {
    const { bio, profilePhoto, username } = req.body;
  
    // Build profile object
    const profileFields = {};
    if (bio !== undefined) profileFields.bio = bio;
    if (profilePhoto !== undefined) profileFields.profilePhoto = profilePhoto;
    if (username) profileFields.username = username;
  
    try {
      let user = await User.findById(req.user.id);
  
      if (!user) {
         return res.status(404).json({ msg: 'User not found' });
      }

      // If user is changing username, check if new username exists
      if (username && username !== user.username) {
          let existingUser = await User.findOne({ username });
          if (existingUser) {
              return res.status(400).json({ msg: 'Username already taken' });
          }
      }
  
      // Update
      user = await User.findByIdAndUpdate(
        req.user.id,
        { $set: profileFields },
        { new: true }
      ).select('-password');
  
      res.json(user);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
});

module.exports = router;
