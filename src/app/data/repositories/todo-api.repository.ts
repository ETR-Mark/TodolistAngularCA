import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { TodoRepository } from './todo.repository';
import { Todo } from '../../core/domain/models/Todo';
import { ApiResponse } from '../../shared/types/ApiResponse';

@Injectable({ providedIn: 'root' })
export class TodoApiRepository extends TodoRepository {
  private baseUrl = 'http://localhost:5102/api/Todos';

  constructor(private http: HttpClient) {
    super();
  }

  getTodos(): Observable<Todo[]> {
    return this.http.get<ApiResponse<Todo[]>>(this.baseUrl).pipe(map((response) => response.data));
  }

  getTodoById(id: number | string): Observable<Todo> {
    return this.http
      .get<ApiResponse<Todo>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  getTodoByKeyword(keyword: string): Observable<Todo[]> {
    return this.http
      .get<ApiResponse<Todo[]>>(`${this.baseUrl}/search?keyword=${keyword}`)
      .pipe(map((response) => response.data));
  }

  markAsCompleted(id: number | string): Observable<Todo> {
    return this.http
      .put<ApiResponse<Todo>>(`${this.baseUrl}/markAsCompleted/${id}`, {})
      .pipe(map((response) => response.data));
  }

  addTodo(todo: Todo): Observable<Todo> {
    return this.http
      .post<ApiResponse<Todo>>(this.baseUrl, todo)
      .pipe(map((response) => response.data));
  }

  updateTodo(id: number | string, todo: Todo): Observable<Todo> {
    return this.http
      .put<ApiResponse<Todo>>(`${this.baseUrl}/${id}`, todo)
      .pipe(map((response) => response.data));
  }

  deleteTodo(id: number | string): Observable<Todo> {
    return this.http
      .delete<ApiResponse<Todo>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }
}
