# Task Management App

A full-featured Task Management Application built with **Angular 18**, supporting both **Arabic** and **English**.

---

## Project Description

This app lets users create, view, edit, delete, search, and filter tasks. Each task carries a title, description, status, priority, due date, and creation timestamp. The Add and Edit pages share a single reusable form component. All data is persisted in the browser's `localStorage` — no backend required.

---

## Features Implemented

- **Task List** — view all tasks in a sortable, filterable list
- **Add Task** — create a new task via a validated reactive form
- **Edit Task** — edit an existing task using the same reusable form component
- **Task Detail** — view full details of a single task
- **Delete Task** — remove a task from the list
- **Search** — filter tasks by title in real time
- **Filter** — filter tasks by status (To Do / In Progress / Done) and priority (Low / Medium / High)
- **Bilingual Support** — toggle between English and Arabic using `@angular/localize`
- **LocalStorage Persistence** — tasks survive page refreshes with no backend
- **Form Validation** — required fields, length limits, and date constraints enforced

---

## Task Fields

| Field       | Type   | Options                  |
| ----------- | ------ | ------------------------ |
| Title       | Text   | —                        |
| Description | Text   | —                        |
| Status      | Select | To Do, In Progress, Done |
| Priority    | Select | Low, Medium, High        |
| Due Date    | Date   | —                        |
| Created At  | Auto   | set on creation          |

---

## Routes

| Path              | Description        |
| ----------------- | ------------------ |
| `/tasks`          | Task list          |
| `/tasks/new`      | Add new task       |
| `/tasks/edit/:id` | Edit existing task |
| `/tasks/:id`      | Task detail view   |

---

## Tech Stack

- Angular 18
- TypeScript
- Angular Router
- Angular Reactive Forms
- `@angular/localize` (i18n — Arabic & English)
- HTML & CSS
- localStorage

---

## Prerequisites

- **Node.js** 20.x
- **Angular CLI** 18.x

```bash
npm install -g @angular/cli@18
```

---

## Setup Steps

```bash
# 1. Clone the repository
git clone https://github.com/BaraaMansor/TaskManagementDemo.git
cd TaskManagementDemo

# 2. Install dependencies
npm install
```

---

## How to Run the Project

### Development server

```bash
ng serve
```

Navigate to `http://localhost:4200/`.

### Build for production

```bash
ng build
```
