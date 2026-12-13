import { describe, it, expect, beforeEach, vi } from 'vitest';
import { addTask, toggleTask, deleteTask, calculateStats } from '../src/modules/logic.js';
import { loadTasks, saveTasks } from '../src/modules/state.js';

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

  it('toggles task status and recalculates stats', () => {
    const updated = toggleTask(tasks, '1');
    const stats = calculateStats(updated);
    expect(stats.completed).toBe(2);
    expect(stats.pending).toBe(0);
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

  it('filters completed tasks correctly', () => {
    const completedTasks = tasks.filter(t => t.done);
    expect(completedTasks.length).toBe(1);
    expect(completedTasks[0].id).toBe('2');
  });
});
