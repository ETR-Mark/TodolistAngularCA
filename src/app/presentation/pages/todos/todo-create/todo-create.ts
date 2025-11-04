import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { TodoServices } from '../../../../core/services/todo.services';
import { Todo } from '../../../../core/domain/models/Todo';

@Component({
  selector: 'app-todo-create',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './todo-create.html',
  styleUrl: './todo-create.css',
})
export class TodoCreate {
  public todoForm = new FormGroup({
    itemId: new FormControl(0),
    taskName: new FormControl(''),
    taskDescription: new FormControl(''),
    dueDate: new FormControl(''),
    isCompleted: new FormControl(false),
  });
  constructor(
    private http: HttpClient,
    private router: Router,
    private todoService: TodoServices
  ) {}

  handleSubmit() {
    const todo: Todo = { ...this.todoForm.value } as Todo;
    this.createTodo(todo);
  }

  createTodo(todo: Todo) {
    this.todoService.addTodo(todo).subscribe({
      next: (data) => {
        Swal.fire('Task Created!', '', 'success');
        this.router.navigateByUrl('/todos');
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
