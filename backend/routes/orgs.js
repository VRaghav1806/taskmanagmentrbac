const express = require('express');
const User = require('../models/User');
const { auth, checkRole } = require('../middleware/auth');
const router = express.Router();

// Get users in the organization (Admin only)
router.get('/', auth, checkRole(['admin']), async (req, res) => {
  try {
    const users = await User.find({ organization: req.organizationId }).select('-password');
    res.send(users);
  } catch (e) {
    res.status(500).send();
  }
});

module.exports = router;
