import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  tasks = signal<Task[]>([
    {
      id: 1,
      title: 'Task 1',
      description: 'Description for Task 1',
      status: 'todo',
      priority: 'medium',
      dueDate: '',
      createdAt: '',
    },
    {
      id: 2,
      title: 'Task 2',
      description: 'Description for Task 2',
      status: 'in-progress',
      priority: 'high',
      dueDate: '',
      createdAt: '',
    },
    {
      id: 3,
      title: 'Task 3',
      description: 'Description for Task 3',
      status: 'done',
      priority: 'low',
      dueDate: '',
      createdAt: '',
    },
  ]);

  getById(id: number): Task | undefined {
    return this.tasks().find((t) => t.id === id);
  }
}
