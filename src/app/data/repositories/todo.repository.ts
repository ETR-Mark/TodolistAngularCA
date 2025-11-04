import { Observable } from 'rxjs';
import { Todo } from '../../core/domain/models/Todo';

export abstract class TodoRepository {
  abstract getTodos(): Observable<Todo[]>;
  abstract getTodoById(id: number | string): Observable<Todo>;
  abstract getTodoByKeyword(keyword: string): Observable<Todo[]>;
  abstract markAsCompleted(id: number | string): Observable<Todo>;
  abstract addTodo(todo: Todo): Observable<Todo>;
  abstract updateTodo(id: number | string, todo: Todo): Observable<Todo>;
  abstract deleteTodo(id: number | string): Observable<Todo>;
}
