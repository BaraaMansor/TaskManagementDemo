import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;

  searchTerm = signal('');

  filteredTasks = computed(() =>
    this.tasks().filter((task) =>
      task.title.toLowerCase().includes(this.searchTerm().toLowerCase()),
    ),
  );
}
