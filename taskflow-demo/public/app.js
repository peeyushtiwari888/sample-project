const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');
const message = document.getElementById('message');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');
const pendingCount = document.getElementById('pending-count');

let tasks = [];

async function loadTasks() {
  const response = await fetch('/api/tasks');
  tasks = await response.json();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = tasks.map((task) => `
    <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
      <span class="task-title">${task.title}</span>
      <button class="complete-button">${task.completed ? 'Undo' : 'Complete'}</button>
      <button class="delete-button">Delete</button>
    </li>
  `).join('');

  updateStatistics();
}

function updateStatistics() {
  const completedTasks = tasks.filter((task) => task.completed).length;
  totalCount.textContent = tasks.length;
  completedCount.textContent = completedTasks;
  pendingCount.textContent = tasks.length - completedTasks;
}

async function addTask() {
  message.textContent = '';

  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: taskInput.value })
    });

    if (!response.ok) {
      throw new Error('Could not add task');
    }

    taskInput.value = '';
    await loadTasks();
  } catch (error) {
    message.textContent = error.message;
  }
}

async function updateTask(id, completed) {
  await fetch(`/api/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });

  await loadTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  tasks = tasks.filter((task) => task.id !== id);
}

addTaskButton.addEventListener('click', addTask);

taskList.addEventListener('click', (event) => {
  const item = event.target.closest('.task-item');
  if (!item) return;

  const id = Number(item.dataset.id);
  const task = tasks.find((itemTask) => itemTask.id === id);

  if (event.target.classList.contains('complete-button')) {
    updateTask(id, !task.completed);
  }

  if (event.target.classList.contains('delete-button')) {
    deleteTask(id);
  }
});

loadTasks();
