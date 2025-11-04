import { ResolveFn } from '@angular/router';
import { Todo } from '../../core/domain/models/Todo';
import { inject } from '@angular/core';
import { TodoServices } from '../../core/services/todo.services';

export const todoResolver: ResolveFn<Todo[]> = (route, state) => {
  const todoService = inject(TodoServices);
  return todoService.getTodos();
};
