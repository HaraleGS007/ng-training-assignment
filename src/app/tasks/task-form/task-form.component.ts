import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task-service.service';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
 @Input() task?: Task;
@Output() close = new EventEmitter<void>();

Taskform: FormGroup;

constructor(
  private fb: FormBuilder,
  private taskService: TaskService
) {

   this.Taskform = this.fb.group({
    assignedTo: ['', Validators.required],
    status: ['', Validators.required],
    dueDate: ['', Validators.required],
    priority: ['', Validators.required],
    description: ['']
  });
}

ngOnInit(): void {
 
  if (this.task) {
    this.Taskform.patchValue(this.task);
  }
}

save() {
  if (this.Taskform.invalid) {
    this.Taskform.markAllAsTouched(); 
    alert('Please fill all required fields');
    return;
  }

  const taskData: Task = {
    id: this.task?.id || Date.now(),
    ...this.Taskform.value
  };

  if (this.task) {
    this.taskService.updateTask(taskData);
    alert('Task updated successfully!'); 
  } else {
    this.taskService.addTask(taskData);
    alert('Task added successfully!'); 
  }

  this.close.emit();
}


}