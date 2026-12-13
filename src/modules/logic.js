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

export const getUpcomingTasks = (tasks) => {
  const today = new Date().toISOString().split('T')[0];
  const weekEnd = new Date(`${today}T00:00:00.000Z`);
  weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);
  const lastDay = weekEnd.toISOString().split('T')[0];

  return tasks
    .filter(task => !task.done && task.dueDate && task.dueDate >= today && task.dueDate <= lastDay)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
};

export const getWeekDates = (referenceDate = new Date(), weekOffset = 0) => {
  const monday = new Date(referenceDate);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) + weekOffset * 7);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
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
