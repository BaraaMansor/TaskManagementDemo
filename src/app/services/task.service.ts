import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

const TASKS_KEY = 'app_tasks';

const DEFAULT_TASKS: Task[] = [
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
];

@Injectable({ providedIn: 'root' })
export class TaskService {
  tasks = signal<Task[]>(this.loadTasks());

  private loadTasks(): Task[] {
    const savedTasks = localStorage.getItem(TASKS_KEY);
    if (!savedTasks) return DEFAULT_TASKS;

    try {
      return JSON.parse(savedTasks) as Task[];
    } catch {
      return DEFAULT_TASKS;
    }
  }

  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }

  getById(id: number): Task | undefined {
    return this.tasks().find((t) => t.id === id);
  }

  add(task: Omit<Task, 'id' | 'createdAt'>): void {
    const newTask: Task = {
      ...task,
      id: this.tasks().length + 1,
      createdAt: new Date().toISOString().split('T')[0],
    };
    this.tasks.update((list) => {
      const updatedTasks = [...list, newTask];
      this.saveTasks(updatedTasks);
      return updatedTasks;
    });
  }

  update(id: number, task: Omit<Task, 'id' | 'createdAt'>): void {
    this.tasks.update((list) => {
      const updatedTasks = list.map((currentTask) =>
        currentTask.id === id ? { ...currentTask, ...task } : currentTask,
      );
      this.saveTasks(updatedTasks);
      return updatedTasks;
    });
  }

  markDone(id: number): void {
    this.tasks.update((list) => {
      const updatedTasks = list.map((task) =>
        task.id === id ? { ...task, status: 'done' as const } : task,
      );
      this.saveTasks(updatedTasks);
      return updatedTasks;
    });
  }

  delete(id: number): void {
    this.tasks.update((list) => {
      const updatedTasks = list.filter((task) => task.id !== id);
      this.saveTasks(updatedTasks);
      return updatedTasks;
    });
  }
}
