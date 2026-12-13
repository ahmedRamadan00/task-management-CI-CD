import { getWeekDates } from '../modules/logic.js';

export const renderSidebar = (activeFilter, onFilter, currentTheme, onToggleTheme) => {
  const filters = ['Overview', 'My Tasks', 'Completed', 'Upcoming', 'Overdue'];
  const themeToggleLabel = currentTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  const themeToggleIcon = currentTheme === 'light'
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>`;
  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = `
    <div class="logo">TaskBoard</div>
    <nav></nav>
    <div class="sidebar-footer">
      <a class="github-link" href="https://github.com/ahmedRamadan00/task-management-CI-CD" target="_blank" rel="noopener noreferrer" aria-label="View repository on GitHub" title="View repository on GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.74.5 12.22c0 5.18 3.34 9.58 7.97 11.13.58.11.79-.25.79-.56v-2.17c-3.24.72-3.92-1.42-3.92-1.42-.53-1.38-1.3-1.75-1.3-1.75-1.06-.74.08-.72.08-.72 1.17.08 1.79 1.23 1.79 1.23 1.04 1.82 2.73 1.3 3.4.99.11-.77.41-1.3.74-1.6-2.59-.3-5.31-1.33-5.31-5.93 0-1.31.46-2.38 1.22-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02 0 2.05.14 3.01.41 2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.76.84 1.22 1.91 1.22 3.22 0 4.61-2.73 5.63-5.33 5.92.42.37.79 1.1.79 2.23v3.3c0 .31.21.67.8.56 4.62-1.55 7.96-5.95 7.96-11.13C23.5 5.74 18.35.5 12 .5Z"/></svg>
      </a>
      <button class="theme-toggle" id="theme-toggle-btn" type="button" aria-label="${themeToggleLabel}" title="${themeToggleLabel}" aria-pressed="${currentTheme === 'dark'}">
        ${themeToggleIcon}
      </button>
    </div>
  `;

  const nav = aside.querySelector('nav');
  filters.forEach(f => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = f;
    a.className = activeFilter === f ? 'active' : '';
    if (activeFilter === f) a.setAttribute('aria-current', 'page');
    a.addEventListener('click', (e) => { e.preventDefault(); onFilter(f); });
    nav.appendChild(a);
  });

  aside.querySelector('#theme-toggle-btn').addEventListener('click', onToggleTheme);

  return aside;
};

export const renderHeader = (activeFilter, currentView, onViewChange, onAdd) => {
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <div class="header-copy">
      <p class="header-date"></p>
      <h1></h1>
    </div>
  `;
  header.querySelector('.header-date').textContent = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).format(new Date());
  header.querySelector('h1').textContent = activeFilter;

  const actions = document.createElement('div');
  actions.className = 'header-actions';
  const viewToggle = document.createElement('div');
  viewToggle.className = 'view-toggle';
  viewToggle.setAttribute('role', 'group');
  viewToggle.setAttribute('aria-label', 'Task view');

  [
    { value: 'list', label: 'List', icon: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>' },
    { value: 'week', label: 'Week', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h2m4 0h2m-8 4h2"/>' }
  ].forEach(({ value, label, icon }) => {
    const button = document.createElement('button');
    button.className = 'view-toggle-button';
    button.type = 'button';
    button.setAttribute('aria-pressed', String(currentView === value));
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${label}</span>`;
    button.addEventListener('click', () => onViewChange(value));
    viewToggle.appendChild(button);
  });

  actions.appendChild(viewToggle);
  const btn = document.createElement('button');
  btn.innerHTML = 'Add task <kbd>N</kbd>';
  btn.className = 'btn-primary';
  btn.setAttribute('aria-label', 'Add task (keyboard shortcut N)');
  btn.addEventListener('click', onAdd);
  actions.appendChild(btn);
  header.appendChild(actions);
  return header;
};

export const renderModal = (onSave, task = {}) => {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal card">
      <div class="modal-header">
        <h2>${task.id ? 'Edit Task' : 'Create New Task'}</h2>
      </div>
      <div class="modal-body">
        <label for="task-title">Title</label>
        <input type="text" id="task-title" placeholder="What needs doing?" value="${task.text || ''}" required>
        <label for="task-desc">Description</label>
        <textarea id="task-desc" placeholder="Add more details...">${task.description || ''}</textarea>
        <div class="field-group">
          <div>
            <label for="task-date">Due Date</label>
            <input type="date" id="task-date" value="${task.dueDate || ''}">
          </div>
          <div>
            <label for="task-priority">Priority</label>
            <select id="task-priority">
              <option value="Low" ${task.priority === 'Low' ? 'selected' : ''}>Low</option>
              <option value="Medium" ${task.priority === 'Medium' || !task.priority ? 'selected' : ''}>Medium</option>
              <option value="High" ${task.priority === 'High' ? 'selected' : ''}>High</option>
              <option value="Urgent" ${task.priority === 'Urgent' ? 'selected' : ''}>Urgent</option>
            </select>
          </div>
        </div>
      </div>
      <div class="actions">
        <button id="cancel-task" class="btn-secondary">Cancel</button>
        <button id="save-task" class="btn-primary">${task.id ? 'Save Changes' : 'Create Task'}</button>
      </div>
    </div>
  `;

  const close = () => {
    overlay.remove();
    document.body.style.overflow = '';
  };

  document.body.style.overflow = 'hidden';

  overlay.querySelector('#save-task').addEventListener('click', () => {
    const title = overlay.querySelector('#task-title').value;
    const description = overlay.querySelector('#task-desc').value;
    const dueDate = overlay.querySelector('#task-date').value;
    const priority = overlay.querySelector('#task-priority').value;
    if (title.trim()) {
      onSave({ ...task, text: title, description, priority, dueDate }, task.id);
      close();
    }
  });

  overlay.querySelector('#cancel-task').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  const handleKeydown = (e) => {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', handleKeydown);
    }
  };
  document.addEventListener('keydown', handleKeydown);

  return overlay;
};

export const renderStats = (stats) => {
  const div = document.createElement('div');
  div.className = 'stats';
  const completionPercentage = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
  const statCards = [
    { key: 'total', label: 'Total', value: stats.total, icon: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>' },
    { key: 'pending', label: 'Pending', value: stats.pending, icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
    { key: 'completed', label: 'Completed', value: stats.completed, icon: '<path d="m5 12 4 4L19 6"/>' },
    { key: 'overdue', label: 'Overdue', value: stats.overdue, icon: '<path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4m0 3h.01"/>' }
  ];

  div.innerHTML = statCards.map(({ key, label, value, icon }) => `
    <div class="stat-card stat-card-${key}">
      <div class="stat-card-heading">
        <h3>${label}</h3>
        <span class="stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">${icon}</svg>
        </span>
      </div>
      <p>${value}</p>
      ${key === 'completed' ? `
        <div class="stat-progress" role="progressbar" aria-label="Tasks completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${completionPercentage}">
          <span style="width: ${completionPercentage}%"></span>
        </div>
      ` : ''}
    </div>
  `).join('');
  return div;
};

export const renderTaskList = (tasks, onToggle, onDelete, onEdit, onAdd) => {
  const ul = document.createElement('ul');
  ul.className = 'task-list';
  if (tasks.length === 0) {
    ul.innerHTML = `
      <li class="empty-state">
        <div class="empty-state-icon" aria-hidden="true">+</div>
        <h2>Nothing here yet</h2>
        <p>No tasks match this view right now. Try another view or add a task.</p>
        <button class="btn-primary" type="button">Add task</button>
      </li>
    `;
    ul.querySelector('button').addEventListener('click', onAdd);
    return ul;
  }
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = `task-card priority-${(t.priority || 'medium').toLowerCase()} ${t.done ? 'done' : ''}`;
    li.innerHTML = `
      <input type="checkbox" ${t.done ? 'checked' : ''}>
      <div class="task-info">
        <span class="task-text">${t.text}</span>
        <div class="task-meta">
          <span class="task-due">${t.dueDate || 'No date'}</span>
          <span class="badge badge-${(t.priority || 'medium').toLowerCase()}">${t.priority || 'Medium'}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="btn-secondary edit-btn" type="button">Edit</button>
        <button class="btn-danger" type="button">Delete</button>
      </div>
    `;
    li.querySelector('input').addEventListener('change', () => onToggle(t.id));
    li.querySelector('.edit-btn').addEventListener('click', () => onEdit(t));
    li.querySelector('.btn-danger').addEventListener('click', () => {
      if(confirm('Delete this task?')) onDelete(t.id);
    });
    ul.appendChild(li);
  });
  return ul;
};

const formatUpcomingDate = (dateValue) => {
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysUntil = Math.round((date.getTime() - today.getTime()) / 86400000);
  if (daysUntil === 0) return 'Today';
  if (daysUntil === 1) return 'Tomorrow';

  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }).format(date);
};

export const renderUpcoming = (tasks, onEdit, onAdd, onViewAll) => {
  const section = document.createElement('section');
  section.className = 'upcoming-panel';
  section.setAttribute('aria-labelledby', 'upcoming-heading');
  section.innerHTML = `
    <div class="upcoming-heading">
      <div>
        <p class="upcoming-kicker">PLAN AHEAD</p>
        <h2 id="upcoming-heading">Upcoming this week</h2>
        <p class="upcoming-summary"></p>
      </div>
      <span class="upcoming-count" aria-hidden="true">${tasks.length}</span>
    </div>
  `;
  section.querySelector('.upcoming-summary').textContent =
    `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} due`;

  if (tasks.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'upcoming-empty';
    empty.innerHTML = `
      <p>Nothing due in the next seven days.</p>
      <button class="btn-secondary" type="button">Plan a task</button>
    `;
    empty.querySelector('button').addEventListener('click', onAdd);
    section.appendChild(empty);
    return section;
  }

  const list = document.createElement('ul');
  list.className = 'upcoming-list';
  list.setAttribute('aria-label', 'Tasks due in the next seven days');

  tasks.slice(0, 4).forEach(task => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.className = 'upcoming-task';
    button.type = 'button';
    button.setAttribute('aria-label', `Edit task: ${task.text}`);

    const details = document.createElement('span');
    details.className = 'upcoming-task-details';
    const dueDate = document.createElement('span');
    dueDate.className = 'upcoming-task-date';
    dueDate.textContent = formatUpcomingDate(task.dueDate);
    const title = document.createElement('span');
    title.className = 'upcoming-task-title';
    title.textContent = task.text;
    details.append(dueDate, title);

    const priority = document.createElement('span');
    const priorityName = task.priority || 'Medium';
    priority.className = `badge badge-${priorityName.toLowerCase()}`;
    priority.textContent = priorityName;

    button.append(details, priority);
    button.addEventListener('click', () => onEdit(task));
    item.appendChild(button);
    list.appendChild(item);
  });

  section.appendChild(list);

  if (tasks.length > 4) {
    const viewAll = document.createElement('button');
    viewAll.className = 'btn-secondary upcoming-view-all';
    viewAll.type = 'button';
    viewAll.textContent = 'View all upcoming';
    viewAll.addEventListener('click', onViewAll);
    section.appendChild(viewAll);
  }

  return section;
};

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const renderWeekView = (tasks, weekOffset, onEdit, onAdd, onWeekChange) => {
  const dates = getWeekDates(new Date(), weekOffset);
  const todayKey = toDateKey(new Date());
  const dateLabel = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
  const rangeLabel = `${dateLabel.format(dates[0])} – ${new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(dates[6])}`;
  const section = document.createElement('section');
  section.className = 'week-view';
  section.setAttribute('aria-labelledby', 'week-view-heading');
  section.innerHTML = `
    <div class="week-view-toolbar">
      <div>
        <p class="upcoming-kicker">WEEKLY PLANNER</p>
        <h2 id="week-view-heading"></h2>
        <p class="week-view-range"></p>
      </div>
      <div class="week-navigation" aria-label="Week navigation">
        <button class="week-nav-button previous-week" type="button" aria-label="Previous week">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button class="week-nav-today" type="button">Today</button>
        <button class="week-nav-button next-week" type="button" aria-label="Next week">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
    <ol class="week-grid" aria-label="Tasks by day this week"></ol>
    <p class="week-view-note">Tasks outside this week or without a due date are available in List view.</p>
  `;
  section.querySelector('#week-view-heading').textContent =
    weekOffset === 0 ? 'This week' : 'Week planner';
  section.querySelector('.week-view-range').textContent = rangeLabel;
  section.querySelector('.previous-week').addEventListener('click', () => onWeekChange(weekOffset - 1));
  section.querySelector('.next-week').addEventListener('click', () => onWeekChange(weekOffset + 1));
  section.querySelector('.week-nav-today').addEventListener('click', () => onWeekChange(0));

  const grid = section.querySelector('.week-grid');
  dates.forEach(date => {
    const dateKey = toDateKey(date);
    const dayTasks = tasks.filter(task => task.dueDate === dateKey);
    const day = document.createElement('li');
    day.className = `week-day${dateKey === todayKey ? ' is-today' : ''}`;
    if (dateKey === todayKey) day.setAttribute('aria-current', 'date');

    const heading = document.createElement('div');
    heading.className = 'week-day-heading';
    const dayName = document.createElement('span');
    dayName.className = 'week-day-name';
    dayName.textContent = new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(date);
    const dayNumber = document.createElement('span');
    dayNumber.className = 'week-day-number';
    dayNumber.textContent = String(date.getDate());
    const dayCount = document.createElement('span');
    dayCount.className = 'week-day-count';
    dayCount.textContent = String(dayTasks.length);
    dayCount.setAttribute('aria-label', `${dayTasks.length} ${dayTasks.length === 1 ? 'task' : 'tasks'}`);
    heading.append(dayName, dayNumber, dayCount);

    const taskList = document.createElement('ul');
    taskList.className = 'week-day-tasks';
    if (dayTasks.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'week-day-empty';
      empty.textContent = 'Clear';
      taskList.appendChild(empty);
    }

    dayTasks.forEach(task => {
      const item = document.createElement('li');
      const taskButton = document.createElement('button');
      taskButton.className = 'week-task';
      taskButton.type = 'button';
      taskButton.setAttribute('aria-label', `Edit task: ${task.text}`);
      const title = document.createElement('span');
      title.className = 'week-task-title';
      title.textContent = task.text;
      const priorityName = task.priority || 'Medium';
      taskButton.classList.add(`priority-${priorityName.toLowerCase()}`);
      const priority = document.createElement('span');
      priority.className = `badge badge-${priorityName.toLowerCase()}`;
      priority.textContent = priorityName;
      taskButton.append(title, priority);
      taskButton.addEventListener('click', () => onEdit(task));
      item.appendChild(taskButton);
      taskList.appendChild(item);
    });

    const addButton = document.createElement('button');
    addButton.className = 'week-add-task';
    addButton.type = 'button';
    addButton.innerHTML = '<span aria-hidden="true">+</span><span>Add task</span>';
    addButton.setAttribute('aria-label', `Add task for ${new Intl.DateTimeFormat(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    }).format(date)}`);
    addButton.addEventListener('click', () => onAdd(dateKey));

    day.append(heading, taskList, addButton);
    grid.appendChild(day);
  });

  return section;
};
