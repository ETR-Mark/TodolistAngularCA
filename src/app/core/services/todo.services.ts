import { Injectable } from '@angular/core';
import { TodoApiRepository } from '../../data/repositories/todo-api.repository';
import { Observable } from 'rxjs';
import { Todo } from '../domain/models/Todo';

@Injectable({
  providedIn: 'root',
})
export class TodoServices {
  constructor(private todoRepository: TodoApiRepository) {}

  getTodos(): Observable<Todo[]> {
    return this.todoRepository.getTodos();
  }
  getTodoById(id: number | string): Observable<Todo> {
    return this.todoRepository.getTodoById(id);
  }
  getTodoByKeyword(keyword: string): Observable<Todo[]> {
    return this.todoRepository.getTodoByKeyword(keyword);
  }
  markAsCompleted(id: number | string): Observable<Todo> {
    return this.todoRepository.markAsCompleted(id);
  }
  addTodo(todo: Todo): Observable<Todo> {
    return this.todoRepository.addTodo(todo);
  }
  updateTodo(id: number | string, todo: Todo): Observable<Todo> {
    return this.todoRepository.updateTodo(id, todo);
  }
  deleteTodo(id: number | string): Observable<Todo> {
    return this.todoRepository.deleteTodo(id);
  }
}
