import { Component } from '@angular/core';

export interface Task {
  id: number;
  task: string;
  status: string;
}
@Component({
  selector: 'app-todo-items',
  templateUrl: './todo-items.component.html',
  styleUrls: ['./todo-items.component.css']
})
export class TodoItemsComponent {

  Todo: Task[] = [];
  newTaskName: string = '';
  newStatus: string = '';

  editId: number | null = null;

  constructor() {}

  addTodo(): void {

    if (this.newTaskName.trim() === '') {
      alert('Please enter a task name.');
      return;
    }

    if (this.newStatus === '') {
      alert('Please select a status.');
      return;
    }

    // Update existing todo
    if (this.editId !== null) {
      const task = this.Todo.find(todo => todo.id === this.editId);
      if (task) {
        task.task = this.newTaskName;
        task.status = this.newStatus;
      }

      this.editId = null;
      this.newTaskName = '';
      this.newStatus = '';
      return;
    }

    // Add new todo
    const newTodo: Task = {
      id: Date.now(),
      task: this.newTaskName,
      status: this.newStatus
    };

    this.Todo.push(newTodo);
    this.newTaskName = '';
    this.newStatus = '';
  }

  editTodo(id: number): void {
    const task = this.Todo.find(todo => todo.id === id);

    if (task) {
      this.newTaskName = task.task;
      this.newStatus = task.status;
      this.editId = task.id;
    }
  }

  deleteTodo(id: number): void {
    this.Todo = this.Todo.filter(todo => todo.id !== id);
  }

  completeTodo(id: number): void {
    const task = this.Todo.find(todo => todo.id === id);

    if (task) {
      task.status = 'Completed';
    }
  }
}