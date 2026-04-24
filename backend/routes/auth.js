const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Organization = require('../models/Organization');
const router = express.Router();

// Register a new organization and admin user
router.post('/register', async (req, res) => {
  try {
    const { orgName, email, password } = req.body;
    
    // Check if user exists
    let userExists = await User.findOne({ email });
    if (userExists) return res.status(400).send({ error: 'Email already registered' });

    let org = await Organization.findOne({ name: orgName });
    let role = 'member';

    if (!org) {
      org = new Organization({ name: orgName });
      await org.save();
      role = 'admin'; // First user is Admin
    }

    const user = new User({
      email,
      password,
      organization: org._id,
      role
    });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret_key');
    res.status(201).send({ 
      user: {
        _id: user._id,
        email: user.email,
        role: user.role,
        organizationName: org.name
      }, 
      token 
    });
  } catch (e) {
    console.error('Registration error:', e);
    res.status(400).send({ error: e.message || 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email }).populate('organization');
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).send({ error: 'Invalid login credentials' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret_key');
    res.send({ 
      user: {
        _id: user._id,
        email: user.email,
        role: user.role,
        organizationName: user.organization.name
      }, 
      token 
    });
  } catch (e) {
    res.status(400).send(e);
  }
});

module.exports = router;
