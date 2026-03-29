const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Add task
router.post('/add', async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.send(task);
});

// Get all tasks
router.get('/', async (req, res) => {
    const tasks = await Task.find();
    res.send(tasks);
});

// Update task
router.put('/:id', async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send(task);
});

// Delete task
router.delete('/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

module.exports = router;