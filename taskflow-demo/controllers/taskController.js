const tasks = require('../data/tasks');

function getTasks(req, res) {
  res.json(tasks);
}

function createTask(req, res) {
  const task = {
    id: Date.now(),
    title: req.body.title,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  res.status(201).json(task);
}

function updateTask(req, res) {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  if (req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }

  if (req.body.title !== undefined) {
    task.title = req.body.title;
  }

  res.json(task);
}

function deleteTask(req, res) {
  const taskIndex = tasks.findIndex((item) => item.id === Number(req.params.id));

  if (taskIndex !== -1) {
    tasks.splice(taskIndex, 1);
  }

  res.json({ message: 'Task deleted' });
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
