import { describe, it, expect, beforeEach, vi } from 'vitest';
import { addTask, toggleTask, deleteTask, calculateStats, getUpcomingTasks, getWeekDates } from '../src/modules/logic.js';
import { loadTasks, saveTasks, loadTheme } from '../src/modules/state.js';
import { renderSidebar } from '../src/components/ui.js';

describe('Functional Dashboard Tests', () => {
  let tasks = [];

  beforeEach(() => {
    tasks = [
      { id: '1', text: 'Task 1', done: false },
      { id: '2', text: 'Task 2', done: true }
    ];
    localStorage.clear();
  });

  it('creates task via modal data submission', () => {
    const result = addTask(tasks, { text: 'New Modal Task' });
    expect(result.tasks.length).toBe(3);
    expect(result.tasks[2].text).toBe('New Modal Task');
  });

  it('calculates statistics accurately including overdue tasks', () => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const tasks = [
      { id: '1', text: 'Task 1', done: false, dueDate: today },
      { id: '2', text: 'Task 2', done: true, dueDate: yesterday }, // Completed, shouldn't be overdue
      { id: '3', text: 'Task 3', done: false, dueDate: yesterday } // Incomplete, should be overdue
    ];
    const stats = calculateStats(tasks);
    expect(stats.total).toBe(3);
    expect(stats.completed).toBe(1);
    expect(stats.pending).toBe(2);
    expect(stats.overdue).toBe(1);
  });

  it('lists unfinished tasks due in the next seven days in date order', () => {
    const dateOffset = (days) => {
      const date = new Date();
      date.setUTCHours(0, 0, 0, 0);
      date.setUTCDate(date.getUTCDate() + days);
      return date.toISOString().split('T')[0];
    };
    const tasks = [
      { id: 'later', done: false, dueDate: dateOffset(5) },
      { id: 'today', done: false, dueDate: dateOffset(0) },
      { id: 'overdue', done: false, dueDate: dateOffset(-1) },
      { id: 'completed', done: true, dueDate: dateOffset(2) },
      { id: 'next-week', done: false, dueDate: dateOffset(7) },
      { id: 'no-date', done: false, dueDate: '' }
    ];

    expect(getUpcomingTasks(tasks).map(task => task.id)).toEqual(['today', 'later']);
  });

  it('builds a Monday-to-Sunday week and moves it by offset', () => {
    const referenceDate = new Date(2026, 11, 13, 12);
    const thisWeek = getWeekDates(referenceDate);
    const nextWeek = getWeekDates(referenceDate, 1);

    expect(thisWeek).toHaveLength(7);
    expect(thisWeek[0].getDay()).toBe(1);
    expect(thisWeek[0].getDate()).toBe(7);
    expect(thisWeek[6].getDay()).toBe(0);
    expect(nextWeek[0].getDate()).toBe(14);
  });

  it('deletes a task successfully', () => {
    const updated = deleteTask(tasks, '1');
    expect(updated.length).toBe(1);
    expect(updated[0].id).toBe('2');
  });

  it('persists tasks to localStorage correctly', () => {
    saveTasks(tasks);
    const loaded = loadTasks();
    expect(loaded.length).toBe(2);
    expect(loaded[0].text).toBe('Task 1');
  });

  it('defaults to light mode when no theme preference is saved', () => {
    expect(loadTheme()).toBe('light');
  });

  it('links to the project repository from the sidebar', () => {
    const sidebar = renderSidebar('Overview', vi.fn(), 'dark', vi.fn());
    const repositoryLink = sidebar.querySelector('.github-link');

    expect(repositoryLink.href).toBe('https://github.com/ahmedRamadan00/task-management-CI-CD');
    expect(repositoryLink.target).toBe('_blank');
    expect(repositoryLink.rel).toBe('noopener noreferrer');
    expect(repositoryLink.getAttribute('aria-label')).toBe('View repository on GitHub');
  });

  it('filters completed tasks correctly', () => {
    const completedTasks = tasks.filter(t => t.done);
    expect(completedTasks.length).toBe(1);
    expect(completedTasks[0].id).toBe('2');
  });
});
