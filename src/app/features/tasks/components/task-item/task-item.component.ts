import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../store/task.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.scss',
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;

  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleComplete = new EventEmitter<string>();

  get overdue() {
    return !this.task.completed && new Date(this.task.dueDate).getTime() < Date.now();
  }
}
