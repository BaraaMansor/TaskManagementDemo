import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskPriority, TaskStatus } from '../../models/task.model';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [RouterLink, TranslatePipe, ReactiveFormsModule],
  templateUrl: './task-edit.component.html',
  styleUrl: './task-edit.component.scss',
})
export class TaskEditComponent {
  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  private router = inject(Router);

  taskId = Number(this.route.snapshot.paramMap.get('id'));
  task = this.taskService.getById(this.taskId);

  form = this.formBuilder.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    status: ['todo'],
    priority: ['medium'],
    dueDate: [''],
  });

  constructor() {
    if (this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        status: this.task.status,
        priority: this.task.priority,
        dueDate: this.task.dueDate,
      });
    }
  }

  get titleControl() {
    return this.form.controls.title;
  }

  get descriptionControl() {
    return this.form.controls.description;
  }

  submit(): void {
    if (this.form.invalid || !this.task) return;

    const formValue = this.form.getRawValue();
    this.taskService.update(this.taskId, {
      title: (formValue.title ?? '').trim(),
      description: (formValue.description ?? '').trim(),
      status: formValue.status as TaskStatus,
      priority: formValue.priority as TaskPriority,
      dueDate: formValue.dueDate ?? '',
    });
    this.router.navigate(['/tasks', this.taskId]);
  }
}
