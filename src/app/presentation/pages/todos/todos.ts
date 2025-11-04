import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { TodoServices } from '../../../core/services/todo.services';
import { Todo } from '../../../core/domain/models/Todo';

@Component({
  selector: 'app-todos',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  public todoList = signal<Todo[]>([]);

  constructor(private todoService: TodoServices, private route: ActivatedRoute) {
    this.route.data.subscribe({
      next: (resolver) => {
        this.todoList.set(resolver['todos']);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  searchForm = new FormGroup({
    keyword: new FormControl(''),
  });

  fetchTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todoList.set(data);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  searchTodos(keyword: string): void {
    this.todoService.getTodoByKeyword(keyword).subscribe({
      next: (data) => {
        this.todoList.set(data);
      },
      error: (err) => {
        console.error('Error fetching todos:', err);
      },
    });
  }

  markAsCompleted(itemId: number | string): void {
    Swal.fire({
      title: 'Do you want to mark as completed?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result) => {
      if (result.isConfirmed) {
        this.todoService.markAsCompleted(itemId).subscribe({
          next: () => {
            this.fetchTodos();
            Swal.fire('Task Status Updated!', '', 'success');
          },
          error: (err) => {
            console.error('Error fetching todos:', err);
          },
        });
      }
    });
  }

  handleSubmit() {
    const keyword = `${this.searchForm.value.keyword}`;
    if (!keyword) {
      this.fetchTodos();
    } else {
      this.searchTodos(keyword);
    }
  }

  handleDelete(itemId: number | string) {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      3;
      if (result.isConfirmed) {
        this.todoService.deleteTodo(itemId).subscribe({
          next: () => {
            this.fetchTodos();
          },
          error: (err) => {
            console.error('Error deleting todo: ', err);
          },
        });
        Swal.fire({
          title: 'Deleted!',
          text: `Task #${itemId} deleted!`,
          icon: 'success',
        });
      }
    });
  }
}
