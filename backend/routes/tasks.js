const express = require('express');
const Task = require('../models/Task');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Create Task
router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      organization: req.organizationId,
      createdBy: req.user._id,
      history: [{
        action: 'created',
        user: req.user._id,
        details: 'Task created'
      }]
    });
    await task.save();
    res.status(201).send(task);
  } catch (e) {
    console.error('Task creation error:', e);
    res.status(400).send({ error: e.message || 'Task creation failed' });
  }
});

// Get all tasks for organization
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ organization: req.organizationId })
      .populate('createdBy', 'email')
      .populate('assignee', 'email');
    res.send(tasks);
  } catch (e) {
    res.status(500).send();
  }
});

// Update Task
router.patch('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, organization: req.organizationId });
    if (!task) return res.status(404).send();

    // RBAC: Only Admin or Creator can update
    if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Permission denied' });
    }

    const updates = Object.keys(req.body);
    updates.forEach((update) => (task[update] = req.body[update]));
    
    task.history.push({
      action: 'updated',
      user: req.user._id,
      details: `Updated fields: ${updates.join(', ')}`
    });

    await task.save();
    res.send(task);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Delete Task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, organization: req.organizationId });
    if (!task) return res.status(404).send();

    // RBAC: Only Admin or Creator can delete
    if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Permission denied' });
    }

    await task.deleteOne();
    res.send(task);
  } catch (e) {
    res.status(500).send();
  }
});

module.exports = router;
