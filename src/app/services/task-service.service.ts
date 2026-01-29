import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private storageKey = 'taskList';
  private taskSubject = new BehaviorSubject<Task[]>(this.loadTasks());

  getTasks(): Observable<Task[]> {
    return this.taskSubject.asObservable();
  }

  addTask(task: Task): void {
    const tasks = [...this.taskSubject.value, task];
    this.updateStore(tasks);
  }

  updateTask(updatedTask: Task): void {
    const tasks = this.taskSubject.value.map(t =>
      t.id === updatedTask.id ? updatedTask : t
    );
    this.updateStore(tasks);
  }

  deleteTasks(ids: number[]): void {
    const tasks = this.taskSubject.value.filter(t => !ids.includes(t.id));
    this.updateStore(tasks);
  }

  /* ---------- PRIVATE ---------- */
  private loadTasks(): Task[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private updateStore(tasks: Task[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    this.taskSubject.next(tasks);
  }
}