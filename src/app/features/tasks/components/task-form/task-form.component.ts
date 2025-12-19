import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../store/task.model';

function uuid() {
  return crypto?.randomUUID?.() ?? Math.random().toString(16).slice(2);
}

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);

  @Input() task: Task | null = null;

  @Output() cancel = new EventEmitter<void>();
  @Output() create = new EventEmitter<Task>();
  @Output() update = new EventEmitter<{ id: string; changes: Partial<Task> }>();

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    priority: [3 as 1|2|3|4|5, [Validators.required]],
    dueDate: ['', [Validators.required]],
  });

  ngOnChanges() {
    if (this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        dueDate: this.task.dueDate.slice(0, 10),
      });
    } else {
      this.form.reset({ title: '', description: '', priority: 3, dueDate: '' });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const now = new Date().toISOString();
    const value = this.form.value;

    if (!value.title || !value.description || !value.priority || !value.dueDate) return;

    const dueIso = new Date(value.dueDate).toISOString();

    if (!this.task) {
      const newTask: Task = {
        id: uuid(),
        title: value.title.trim(),
        description: value.description.trim(),
        priority: value.priority,
        dueDate: dueIso,
        completed: false,
        createdAt: now,
        updatedAt: now,
      };
      this.create.emit(newTask);
      return;
    }

    this.update.emit({
      id: this.task.id,
      changes: {
        title: value.title.trim(),
        description: value.description.trim(),
        priority: value.priority,
        dueDate: dueIso,
        updatedAt: now,
      },
    });
  }
}
