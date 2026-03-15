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

  add(task: Omit<Task, 'id' | 'createdAt'>): void {
    const newTask: Task = {
      ...task,
      id: this.tasks().length + 1,
      createdAt: new Date().toISOString().split('T')[0],
    };
    this.tasks.update((list) => [...list, newTask]);
  }

  update(id: number, task: Omit<Task, 'id' | 'createdAt'>): void {
    this.tasks.update((list) =>
      list.map((currentTask) =>
        currentTask.id === id ? { ...currentTask, ...task } : currentTask,
      ),
    );
  }

  delete(id: number): void {
    this.tasks.update((list) => list.filter((task) => task.id !== id));
  }
}
