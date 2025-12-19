import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';

import { selectTasksSortedByDueDate } from '../../store/tasks.selectors';
import { selectUserEmail } from '../../../auth/store/auth.selectors';
import * as AuthActions from '../../../auth/store/auth.actions';
import * as TasksActions from '../../store/tasks.actions';
import { Task } from '../../store/task.model';

import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskItemComponent } from '../../components/task-item/task-item.component';

@Component({
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskItemComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss',
})
export class TasksPageComponent {
  private store = inject(Store);
  private router = inject(Router);

  email$ = this.store.select(selectUserEmail);
  tasks$ = this.store.select(selectTasksSortedByDueDate);

  editing = signal<Task | null>(null);
  showForm = signal(false);

  openCreate() {
    this.editing.set(null);
    this.showForm.set(true);
  }

  openEdit(task: Task) {
    this.editing.set(task);
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
  }

  onCreate(task: Task) {
    this.store.dispatch(TasksActions.addTask({ task }));
    this.closeForm();
  }

  onUpdate(payload: { id: string; changes: Partial<Task> }) {
    this.store.dispatch(TasksActions.updateTask(payload));
    this.closeForm();
  }

  onDelete(id: string) {
    if (!confirm('Supprimer cette tâche ?')) return;
    this.store.dispatch(TasksActions.deleteTask({ id }));
  }

  onToggleComplete(id: string) {
    this.store.dispatch(TasksActions.toggleComplete({ id }));
  }

  logout() {
    this.store.dispatch(AuthActions.logout());
    this.router.navigateByUrl('/login');
  }
}