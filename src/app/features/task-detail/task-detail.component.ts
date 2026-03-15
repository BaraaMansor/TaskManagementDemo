import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss',
})
export class TaskDetailComponent {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  private router = inject(Router);

  task: Task | undefined = this.taskService.getById(
    Number(this.route.snapshot.paramMap.get('id')),
  );

  deleteTask(): void {
    if (!this.task) return;
    const shouldDelete = window.confirm(
      $localize`:@@task.delete.confirm:Are you sure you want to delete this task?`,
    );
    if (!shouldDelete) return;

    this.taskService.delete(this.task.id);
    this.router.navigate(['/tasks']);
  }
}
