import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tasks',
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./features/task-list/task-list.component').then(
        (m) => m.TaskListComponent,
      ),
  },
  {
    path: 'tasks/new',
    loadComponent: () =>
      import('./features/task-new/task-new.component').then(
        (m) => m.TaskNewComponent,
      ),
  },
  {
    path: 'tasks/:id',
    loadComponent: () =>
      import('./features/task-detail/task-detail.component').then(
        (m) => m.TaskDetailComponent,
      ),
  },
  {
    path: 'tasks/edit/:id',
    loadComponent: () =>
      import('./features/task-edit/task-edit.component').then(
        (m) => m.TaskEditComponent,
      ),
  },
];
