export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 1 | 2 | 3 | 4 | 5;
  dueDate: string;     // ISO string
  completed: boolean;
  createdAt: string;   // ISO string
  updatedAt: string;   // ISO string
}