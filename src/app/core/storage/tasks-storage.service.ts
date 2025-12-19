import { Injectable } from '@angular/core';
import { Task } from '../../features/tasks/store/task.model';

@Injectable({ providedIn: 'root' })
export class TasksStorageService {
  private key(email: string) {
    return `tasks:${email.toLowerCase()}`;
  }

  load(email: string): Task[] {
    try {
      const raw = localStorage.getItem(this.key(email));
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Task[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  save(email: string, tasks: Task[]) {
    localStorage.setItem(this.key(email), JSON.stringify(tasks));
  }
}
