import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-task-new',
  standalone: true,
  imports: [RouterLink, TranslatePipe, ReactiveFormsModule],
  templateUrl: './task-new.component.html',
  styleUrl: './task-new.component.scss',
})
export class TaskNewComponent {
  private taskService = inject(TaskService);
  private router = inject(Router);

  form = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.maxLength(100),
    ]),
    description: new FormControl('', [Validators.maxLength(500)]),
    status: new FormControl('todo'),
    priority: new FormControl('medium'),
    dueDate: new FormControl(''),
  });

  submit(): void {
    if (this.form.invalid) return;

    const v = this.form.value;
    this.taskService.add({
      title: v.title!.trim(),
      description: v.description?.trim() ?? '',
      status: v.status as any,
      priority: v.priority as any,
      dueDate: v.dueDate ?? '',
    });
    this.router.navigate(['/']);
  }
}
