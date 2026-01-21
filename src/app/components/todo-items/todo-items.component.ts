import { outputAst } from '@angular/compiler';
import { Component, Input , Output,EventEmitter} from '@angular/core';
import { HighlightCompletedTodoDirective } from 'src/app/directives/highlight-completed-todo.directive';
import { Todo } from 'src/app/model/todo.type';

@Component({
  selector: 'app-todo-items',
  standalone : true,
  imports : [HighlightCompletedTodoDirective],
  templateUrl: './todo-items.component.html',
  styleUrls: ['./todo-items.component.scss']
})
export class TodoItemsComponent {
@Input({ required: true }) todo!: Todo;
@Output() todoToggled = new EventEmitter<Todo>(); // 
onToggle() {
    this.todoToggled.emit(this.todo); // send todo to parent
  }

}
