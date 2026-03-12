import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/task-list/task-list.component').then(
        (m) => m.TaskListComponent,
      ),
  },
  {
    path: 'task/new',
    loadComponent: () =>
      import('./features/task-new/task-new.component').then(
        (m) => m.TaskNewComponent,
      ),
  },
  {
    path: 'task/:id',
    loadComponent: () =>
      import('./features/task-detail/task-detail.component').then(
        (m) => m.TaskDetailComponent,
      ),
  },
  {
    path: 'task/:id/edit',
    loadComponent: () =>
      import('./features/task-edit/task-edit.component').then(
        (m) => m.TaskEditComponent,
      ),
  },
];
