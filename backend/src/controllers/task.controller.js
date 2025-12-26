const Task = require("../models/task.model");

// Create Task
exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    userId: req.user.id,
  });
  res.status(201).json(task);
};

// Get User Tasks
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
};

// Get Single Task by ID
exports.getTaskById = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};


// Update Task
exports.updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });

  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json(task);
};

// Delete Task
exports.deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Task deleted" });
};
