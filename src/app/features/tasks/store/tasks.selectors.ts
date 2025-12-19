import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState, selectAll } from './tasks.reducer';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');

export const selectAllTasks = createSelector(
  selectTasksState,
  (state) => selectAll(state)
);

export const selectTasksSortedByDueDate = createSelector(
  selectAllTasks,
  (tasks) =>
    [...tasks].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
);

export const selectActiveTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter(t => !t.completed)
);

export const selectCompletedTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter(t => t.completed)
);
