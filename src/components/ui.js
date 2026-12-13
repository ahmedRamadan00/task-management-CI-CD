export const renderSidebar = (activeFilter, onFilter) => {
  const filters = ['Overview', 'My Tasks', 'Completed'];
  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = `<div class="logo">TaskBoard</div><nav></nav>`;
  const nav = aside.querySelector('nav');
  filters.forEach(f => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = f;
    a.className = activeFilter === f ? 'active' : '';
    a.addEventListener('click', (e) => { e.preventDefault(); onFilter(f); });
    nav.appendChild(a);
  });
  return aside;
};

export const renderHeader = (onAdd) => {
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `<h1>Dashboard</h1>`;
  const btn = document.createElement('button');
  btn.textContent = 'Add Task';
  btn.addEventListener('click', onAdd);
  header.appendChild(btn);
  return header;
};

export const renderModal = (onSave) => {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal card">
      <h2>Add Task</h2>
      <input type="text" id="task-title" placeholder="What needs doing?" required>
      <div class="actions">
        <button id="cancel-task" style="background: var(--color-border); color: var(--color-ink);">Cancel</button>
        <button id="save-task">Save Task</button>
      </div>
    </div>
  `;
  overlay.querySelector('#save-task').addEventListener('click', () => {
    const title = overlay.querySelector('#task-title').value;
    if (title.trim()) { onSave({ text: title }); overlay.remove(); }
  });
  overlay.querySelector('#cancel-task').addEventListener('click', () => overlay.remove());
  return overlay;
};

export const renderStats = (stats) => {
  const div = document.createElement('div');
  div.className = 'stats';
  div.innerHTML = `
    <div class="stat-card"><h3>Total Tasks</h3><p>${stats.total}</p></div>
    <div class="stat-card"><h3>Pending</h3><p>${stats.pending}</p></div>
    <div class="stat-card"><h3>Completed</h3><p>${stats.completed}</p></div>
  `;
  return div;
};

export const renderTaskList = (tasks, onToggle, onDelete) => {
  const ul = document.createElement('ul');
  ul.className = 'task-list';
  if (tasks.length === 0) {
    ul.innerHTML = `<li class="card">No tasks found.</li>`;
    return ul;
  }
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = `task-card ${t.done ? 'done' : ''}`;
    li.innerHTML = `
      <input type="checkbox" ${t.done ? 'checked' : ''}>
      <span>${t.text}</span>
      <button>Delete</button>
    `;
    li.querySelector('input').addEventListener('change', () => onToggle(t.id));
    li.querySelector('button').addEventListener('click', () => onDelete(t.id));
    ul.appendChild(li);
  });
  return ul;
};
