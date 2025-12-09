import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task.service';
import { Task } from './models/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'task-manager';
  tasks: Task[] = [];
  newTaskTitle: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  // Load all tasks
  loadTasks(): void {
    this.taskService.getTasks().subscribe(result => {
      this.tasks = result;
    });
  }

  // Add a new task
  addTask(): void {
    if (!this.newTaskTitle.trim()) return; // validation

    this.taskService.addTask({
      title: this.newTaskTitle,
      completed: false
    }).subscribe(() => {
      this.newTaskTitle = '';
      this.loadTasks();
    });
  }

  // Toggle completed status
  toggleCompleted(task: Task): void {
    task.completed = !task.completed;

    this.taskService.updateTask(task).subscribe(() => {
      this.loadTasks();
    });
  }

  // Delete task
  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }
}
