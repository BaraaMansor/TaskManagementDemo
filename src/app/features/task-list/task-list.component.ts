import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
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

  searchTerm = signal('');

  filteredTasks = computed(() =>
    this.tasks().filter((task) =>
      task.title.toLowerCase().includes(this.searchTerm().toLowerCase()),
    ),
  );
}
