import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { concatMap, map, tap, withLatestFrom } from 'rxjs/operators';

import * as AuthActions from '../../auth/store/auth.actions';
import * as TasksActions from './tasks.actions';
import { TasksStorageService } from '../../../core/storage/tasks-storage.service';
import { selectUserEmail } from '../../auth/store/auth.selectors';
import { selectAllTasks } from './tasks.selectors';

@Injectable()
export class TasksEffects {

  // ✅ SAFE injections
  private actions$ = inject(Actions);
  private store = inject(Store);
  private storage = inject(TasksStorageService);

  /**
   * 🔐 LOGIN
   * Toujours reset le store AVANT de charger les tâches
   */
  loginFlow$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      concatMap(({ email }) => [
        TasksActions.clearTasks(),
        TasksActions.loadTasks({ email }),
      ])
    )
  );

  /**
   * 📥 Load tasks from localStorage
   */
  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.loadTasks),
      map(({ email }) => {
        const tasks = this.storage.load(email);
        return TasksActions.loadTasksSuccess({ tasks });
      })
    )
  );

  /**
   * 💾 Persist ONLY after real task mutations
   */
  persistTasks$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          TasksActions.addTask,
          TasksActions.updateTask,
          TasksActions.deleteTask,
          TasksActions.toggleComplete
        ),
        withLatestFrom(
          this.store.select(selectUserEmail),
          this.store.select(selectAllTasks)
        ),
        tap(([_, email, tasks]) => {
          if (!email) return;
          this.storage.save(email, tasks);
        })
      ),
    { dispatch: false }
  );

  /**
   * 🚪 LOGOUT
   */
  clearOnLogout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      map(() => TasksActions.clearTasks())
    )
  );
}
