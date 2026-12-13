export const addTask = (tasks, taskData) => {
  if (!taskData.text || !taskData.text.trim()) return { tasks, error: 'Title is required.' };
  const newTask = {
    id: crypto.randomUUID(),
    text: taskData.text.trim(),
    description: taskData.description || '',
    priority: taskData.priority || 'Medium',
    dueDate: taskData.dueDate || '',
    category: taskData.category || 'Other',
    done: false,
    createdAt: new Date().toISOString(),
  };
  return { tasks: [...tasks, newTask], error: null };
};

export const editTask = (tasks, id, updates) => {
  return tasks.map(t => (t.id === id ? { ...t, ...updates } : t));
};

export const deleteTask = (tasks, id) => tasks.filter(t => t.id !== id);

export const toggleTask = (tasks, id) =>
  tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));

export const filterTasks = (tasks, filters) => {
  const now = new Date().toISOString().split('T')[0];
  let filtered = [...tasks];
  if (filters.status === 'Pending') filtered = filtered.filter(t => !t.done);
  if (filters.status === 'Completed') filtered = filtered.filter(t => t.done);
  if (filters.status === 'Overdue') filtered = filtered.filter(t => !t.done && t.dueDate && t.dueDate < now);
  if (filters.status === 'Upcoming') filtered = filtered.filter(t => !t.done && t.dueDate && t.dueDate >= now);

  if (filters.category) filtered = filtered.filter(t => t.category === filters.category);
  if (filters.priority) filtered = filtered.filter(t => t.priority === filters.priority);
  if (filters.search) {
    const term = filters.search.toLowerCase();
    filtered = filtered.filter(t => t.text.toLowerCase().includes(term) || t.description.toLowerCase().includes(term));
  }
  return filtered;
};

export const calculateStats = (tasks) => {
  const now = new Date().toISOString().split('T')[0];
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.done).length,
    pending: tasks.filter(t => !t.done).length,
    overdue: tasks.filter(t => !t.done && t.dueDate && t.dueDate < now).length
  };
};
