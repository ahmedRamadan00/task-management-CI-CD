import { loadTasks, saveTasks } from './modules/state.js';
import { addTask, toggleTask, deleteTask, filterTasks, calculateStats } from './modules/logic.js';
import { renderSidebar, renderHeader, renderStats, renderTaskList, renderModal } from './components/ui.js';
import './styles.css';

const root = document.getElementById('app');
let tasks = loadTasks();
let currentFilter = 'Overview';

const handleAdd = (taskData) => {
  const { tasks: updated, error } = addTask(tasks, taskData);
  if (error) {
    alert(error);
  } else {
    tasks = updated;
    saveTasks(tasks);
    render();
  }
};

const handleToggle = (id) => {
  tasks = toggleTask(tasks, id);
  saveTasks(tasks);
  render();
};

const handleDelete = (id) => {
  if (confirm('Delete this task?')) {
    tasks = deleteTask(tasks, id);
    saveTasks(tasks);
    render();
  }
};

const handleFilter = (filter) => {
  currentFilter = filter;
  render();
};

const render = () => {
  root.innerHTML = '';
  const dashboard = document.createElement('div');
  dashboard.className = 'dashboard';

  const sidebar = renderSidebar(currentFilter, handleFilter);
  const main = document.createElement('main');
  main.className = 'main-content';

  const header = renderHeader(() => document.body.appendChild(renderModal(handleAdd)));
  const stats = renderStats(calculateStats(tasks));

  const filtered = filterTasks(tasks, {
    status: currentFilter === 'My Tasks' ? 'Pending' : (currentFilter === 'Completed' ? 'Completed' : 'All')
  });

  const list = renderTaskList(filtered, handleToggle, handleDelete);

  main.appendChild(header);
  main.appendChild(stats);
  main.appendChild(list);

  dashboard.appendChild(sidebar);
  dashboard.appendChild(main);
  root.appendChild(dashboard);
};

render();
