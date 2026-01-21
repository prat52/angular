import { Component, inject, OnInit, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

import { TodosService } from '../services/todos.service';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { TodoItemsComponent } from '../components/todo-items/todo-items.component';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos.pipe';

@Component({
  selector: 'app-todos',
  standalone:true,
  imports: [NgFor,NgIf,TodoItemsComponent,FormsModule,FilterTodosPipe],
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {
  private todosService = inject(TodosService);
  searchTerm = signal('');

  todoItems = signal<Todo[]>([]);

  ngOnInit(): void {
    this.todosService.getTodosFromAPi().subscribe({
      next: (todos) => {
        this.todoItems.set(todos);
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }
  updateTodoItem(todoItem : Todo){
    this.todoItems.update((todos)=>{
      return todos.map(todo=>{
        if(todo.id === todoItem.id){
          return{
            ...todo,
            completed : !todo.completed
          }
        }
        return todo;
      })
    })
  }
}
