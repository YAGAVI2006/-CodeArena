const User = require('../models/User');

const roleMiddleware = (roles) => async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(401).json({ msg: 'User not found' });
    }

    if (!roles.includes(user.role)) {
        return res.status(403).json({ msg: 'Access denied: requires ' + roles.join(' or ') + ' role' });
    }

    next();
  } catch (err) {
    res.status(500).json({ msg: 'Server error in role verification' });
  }
};

module.exports = roleMiddleware;
