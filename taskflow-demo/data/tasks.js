const tasks = [
  {
    id: 1,
    title: 'Learn JavaScript',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Build REST API',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Push code to GitHub',
    completed: true,
    createdAt: new Date().toISOString()
  }
];

module.exports = tasks;
