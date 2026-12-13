import { loadTasks, saveTasks, loadTheme, saveTheme } from './modules/state.js';
import { addTask, toggleTask, deleteTask, editTask, filterTasks, calculateStats, getUpcomingTasks } from './modules/logic.js';
import { renderSidebar, renderHeader, renderStats, renderTaskList, renderUpcoming, renderWeekView, renderModal } from './components/ui.js';

const root = document.getElementById('app');
let tasks = loadTasks();
let currentFilter = 'Overview';
let currentTheme = loadTheme();
let currentView = 'list';
let weekOffset = 0;

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  saveTheme(theme);
  currentTheme = theme;
  render();
};

const handleToggleTheme = () => {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
};

const handleAddOrEdit = (taskData, id) => {
  if (id) {
    tasks = editTask(tasks, id, taskData);
  } else {
    const { tasks: t, error } = addTask(tasks, taskData);
    if (error) {
      alert(error);
      return;
    }
    tasks = t;
  }
  saveTasks(tasks);
  render();
};

const handleToggle = (id) => {
  tasks = toggleTask(tasks, id);
  saveTasks(tasks);
  render();
};

const handleDelete = (id) => {
  tasks = deleteTask(tasks, id);
  saveTasks(tasks);
  render();
};

const handleFilter = (filter) => {
  currentFilter = filter;
  render();
};

const handleViewChange = (view) => {
  currentView = view;
  render();
};

const handleWeekChange = (offset) => {
  weekOffset = offset;
  render();
};

const render = () => {
  root.innerHTML = '';
  const dashboard = document.createElement('div');
  dashboard.className = 'dashboard';

  const sidebar = renderSidebar(currentFilter, handleFilter, currentTheme, handleToggleTheme);
  const main = document.createElement('main');
  main.className = 'main-content';

  const openTaskModal = (task) => document.body.appendChild(renderModal(handleAddOrEdit, task));
  const openNewTaskModal = () => openTaskModal();
  const header = renderHeader(currentFilter, currentView, handleViewChange, openNewTaskModal);
  const stats = renderStats(calculateStats(tasks));

  const filtered = filterTasks(tasks, {
    status: currentFilter === 'My Tasks' ? 'Pending' :
            currentFilter === 'Completed' ? 'Completed' :
            currentFilter === 'Overdue' ? 'Overdue' :
            currentFilter === 'Upcoming' ? 'Upcoming' : 'All'
  });

  main.appendChild(header);
  main.appendChild(stats);
  if (currentView === 'week') {
    main.appendChild(renderWeekView(
      filtered,
      weekOffset,
      openTaskModal,
      dueDate => openTaskModal({ dueDate }),
      handleWeekChange
    ));
  } else {
    const list = renderTaskList(filtered, handleToggle, handleDelete, openTaskModal, openNewTaskModal);
    const upcoming = renderUpcoming(
      getUpcomingTasks(tasks),
      openTaskModal,
      openNewTaskModal,
      () => handleFilter('Upcoming')
    );
    const content = document.createElement('div');
    content.className = 'dashboard-content';
    content.append(list, upcoming);
    main.appendChild(content);
  }

  dashboard.appendChild(sidebar);
  dashboard.appendChild(main);
  root.appendChild(dashboard);
};

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'n' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
    document.body.appendChild(renderModal(handleAddOrEdit));
  }
});

// Initialize theme
applyTheme(currentTheme);
render();
