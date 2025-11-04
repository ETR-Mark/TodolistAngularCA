import { Routes } from '@angular/router';
import { todoResolver } from './presentation/resolvers/todo.resolver';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./presentation/pages/home/home').then((m) => m.Home),
  },
  {
    path: 'todos',
    loadComponent: () => import('./presentation/pages/todos/todos').then((m) => m.Todos),
    resolve: {
      todos: todoResolver,
    },
  },
  {
    path: 'todos/create',
    pathMatch: 'full',
    loadComponent: () =>
      import('./presentation/pages/todos/todo-create/todo-create').then((m) => m.TodoCreate),
  },
  {
    path: 'todos/:id',
    loadComponent: () =>
      import('./presentation/pages/todos/todo-details/todo-details').then((m) => m.TodoDetails),
  },
];
