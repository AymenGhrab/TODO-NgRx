import { createAction, props } from '@ngrx/store';
import { Task } from './task.model';

export const loadTasks = createAction('[Tasks] Load', props<{ email: string }>());
export const loadTasksSuccess = createAction('[Tasks] Load Success', props<{ tasks: Task[] }>());

export const addTask = createAction('[Tasks] Add', props<{ task: Task }>());
export const updateTask = createAction('[Tasks] Update', props<{ id: string; changes: Partial<Task> }>());
export const deleteTask = createAction('[Tasks] Delete', props<{ id: string }>());
export const toggleComplete = createAction('[Tasks] Toggle Complete', props<{ id: string }>());

export const clearTasks = createAction('[Tasks] Clear');
