import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../todo-items/todo-items.component';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.css']
})
export class TodolistComponent {

  @Input() todos: Task[] = [];

  @Output() deleteEvent = new EventEmitter<number>();
  @Output() completeEvent = new EventEmitter<number>();
  @Output() editEvent = new EventEmitter<number>(); // ADD THIS

  deleteTodo(id: number): void {
    this.deleteEvent.emit(id);
  }

  completeTodo(id: number): void {
    this.completeEvent.emit(id);
  }

  editTodo(id: number): void { // ADD THIS
    this.editEvent.emit(id);
  }
}