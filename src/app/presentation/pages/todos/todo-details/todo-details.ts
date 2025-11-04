import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { TodoServices } from '../../../../core/services/todo.services';
import { Todo } from '../../../../core/domain/models/Todo';

@Component({
  selector: 'app-todo-details',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './todo-details.html',
  styleUrl: './todo-details.css',
})
export class TodoDetails {
  readonly itemId: any;
  public todoItem = signal<Todo | null>(null);

  public todoForm = new FormGroup({
    itemId: new FormControl(0),
    taskName: new FormControl(''),
    taskDescription: new FormControl(''),
    dueDate: new FormControl(''),
    isCompleted: new FormControl(false),
  });

  constructor(
    private route: ActivatedRoute,
    private todoService: TodoServices,
    private router: Router
  ) {
    this.itemId = this.route.snapshot.paramMap.get('id');
    this.getTodoById(this.itemId);
  }

  getTodoById(itemId: number): void {
    this.todoService.getTodoById(itemId).subscribe({
      next: (todo) => {
        this.todoItem.set(todo);
        this.todoForm.patchValue({
          itemId: parseInt(this.itemId),
          taskName: this.todoItem()?.taskName,
          taskDescription: this.todoItem()?.taskDescription,
          dueDate: this.todoItem()?.dueDate,
          isCompleted: this.todoItem()?.isCompleted,
        });
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  handleSubmit(): void {
    this.updateTodo();
  }

  updateTodo(): void {
    Swal.fire({
      title: 'Do you want to save the changes?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result) => {
      if (result.isConfirmed) {
        this.todoService.updateTodo(this.itemId, this.todoForm.getRawValue() as Todo).subscribe({
          next: (data) => {
            this.todoItem.set(data);
            this.router.navigateByUrl('/todos');
            Swal.fire('Task Updated!', '', 'success');
          },
          error: (err) => {
            console.error(err);
          },
        });
      }
    });
  }

  markAsCompleted(itemId: any): void {
    Swal.fire({
      title: 'Do you want to mark as completed?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result) => {
      if (result.isConfirmed) {
        this.todoService.markAsCompleted(itemId).subscribe({
          next: (response) => {
            this.getTodoById(itemId);
            Swal.fire('Task Status Updated!', '', 'success');
          },
          error: (err) => {
            console.error('Error fetching todos:', err);
          },
        });
      }
    });
  }
}
