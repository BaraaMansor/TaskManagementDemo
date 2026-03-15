import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-new',
  standalone: true,
  imports: [RouterLink, TranslatePipe, ReactiveFormsModule],
  templateUrl: './task-new.component.html',
  styleUrl: './task-new.component.scss',
})
export class TaskNewComponent {
  private formBuilder = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router = inject(Router);

  form = this.formBuilder.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    status: ['todo'],
    priority: ['medium'],
    dueDate: [''],
  });

  get titleControl() {
    return this.form.controls.title;
  }

  get descriptionControl() {
    return this.form.controls.description;
  }

  submit(): void {
    if (this.form.invalid) return;

    const formValue = this.form.getRawValue();
    this.taskService.add({
      title: (formValue.title ?? '').trim(),
      description: (formValue.description ?? '').trim(),
      status: formValue.status as TaskStatus,
      priority: formValue.priority as TaskPriority,
      dueDate: formValue.dueDate ?? '',
    });
    this.router.navigate(['/tasks']);
  }
}
