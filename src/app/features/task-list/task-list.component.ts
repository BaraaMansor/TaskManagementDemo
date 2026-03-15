import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TaskService } from '../../services/task.service';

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
  statusFilter = signal('all');
  priorityFilter = signal('all');

  filteredTasks = computed(() =>
    this.tasks().filter((task) => {
      const matchesTitle = task.title
        .toLowerCase()
        .includes(this.searchTerm().toLowerCase());
      const matchesStatus =
        this.statusFilter() === 'all' || task.status === this.statusFilter();
      const matchesPriority =
        this.priorityFilter() === 'all' ||
        task.priority === this.priorityFilter();

      return matchesTitle && matchesStatus && matchesPriority;
    }),
  );

  markTaskDone(taskId: number, event: MouseEvent): void {
    event.stopPropagation();
    this.taskService.markDone(taskId);
  }
}
