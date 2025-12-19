import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Task } from './task.model';
import * as TasksActions from './tasks.actions';

export interface TasksState extends EntityState<Task> {}

export const tasksAdapter = createEntityAdapter<Task>({
  selectId: (task) => task.id,
  sortComparer: false,
});

export const initialTasksState: TasksState = tasksAdapter.getInitialState();

export const tasksReducer = createReducer(
  initialTasksState,

  on(TasksActions.loadTasksSuccess, (state, { tasks }) =>
    tasksAdapter.setAll(tasks, state)
  ),

  on(TasksActions.addTask, (state, { task }) =>
    tasksAdapter.addOne(task, state)
  ),

  on(TasksActions.updateTask, (state, { id, changes }) =>
    tasksAdapter.updateOne({ id, changes }, state)
  ),

  on(TasksActions.deleteTask, (state, { id }) =>
    tasksAdapter.removeOne(id, state)
  ),

  on(TasksActions.toggleComplete, (state, { id }) => {
    const current = state.entities[id];
    if (!current) return state;
    return tasksAdapter.updateOne(
      { id, changes: { completed: !current.completed, updatedAt: new Date().toISOString() } },
      state
    );
  }),

  on(TasksActions.clearTasks, (state) =>
    tasksAdapter.removeAll(state)
  )
);

export const { selectAll, selectEntities, selectIds, selectTotal } = tasksAdapter.getSelectors();