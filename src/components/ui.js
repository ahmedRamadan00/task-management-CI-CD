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

export const renderHeader = (activeFilter, onAdd) => {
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
  const btn = document.createElement('button');
  btn.innerHTML = 'Add task <kbd>N</kbd>';
  btn.className = 'btn-primary';
  btn.setAttribute('aria-label', 'Add task (keyboard shortcut N)');
  btn.addEventListener('click', onAdd);
  header.appendChild(btn);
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
  div.innerHTML = `
    <div class="stat-card"><h3>Total</h3><p>${stats.total}</p></div>
    <div class="stat-card"><h3>Pending</h3><p>${stats.pending}</p></div>
    <div class="stat-card"><h3>Completed</h3><p>${stats.completed}</p></div>
    <div class="stat-card"><h3>Overdue</h3><p>${stats.overdue}</p></div>
  `;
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
