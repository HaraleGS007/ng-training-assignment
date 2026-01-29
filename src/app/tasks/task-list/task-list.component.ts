import { Component, HostListener } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskFormComponent } from "../task-form/task-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task-service.service';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
tasks: Task[] = [];
  filteredTasks: Task[] = [];
  paginatedTasks: Task[] = [];

  selectedTask?: Task;
  selectedIds: number[] = [];

  showFormModal = false;
  showDeleteModal = false;

  pageSize = 10;
  currentPage = 1;
  totalPages = 1;

  searchText = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    this.filteredTasks = this.tasks.filter(task =>
      task.assignedTo.toLowerCase().includes(this.searchText.toLowerCase())
    );

    this.totalPages = Math.ceil(this.filteredTasks.length / this.pageSize) || 1;
    this.currentPage = 1;
    this.applyPagination();
  }

  applyPagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedTasks = this.filteredTasks.slice(start, start + this.pageSize);
  }

  first(): void {
    this.currentPage = 1;
    this.applyPagination();
  }

  prev(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.applyPagination();
    }
  }

  next(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.applyPagination();
    }
  }

  last(): void {
    this.currentPage = this.totalPages;
    this.applyPagination();
  }

  openAdd(): void {
    this.selectedTask = undefined;
    this.showFormModal = true;
  }

  openEdit(task: Task): void {
    this.selectedTask = task;
    this.showFormModal = true;
  }

  openDelete(task: Task): void {
    this.selectedIds = [task.id];
    this.showDeleteModal = true;
  }

  openMenuId: number | null = null;

toggleMenu(taskId: number, event: Event): void {
  event.stopPropagation();
  this.openMenuId = this.openMenuId === taskId ? null : taskId;
}


@HostListener('document:click')
closeMenu(): void {
  this.openMenuId = null;
}

  confirmDelete(): void {
    this.taskService.deleteTasks(this.selectedIds);
    this.selectedIds = [];
    this.showDeleteModal = false;
  }

  closeForm(): void {
    this.showFormModal = false;
  }

  trackById(index: number, task: Task): number {
    return task.id;
  }


toggleCheckbox(taskId: number, event: Event): void {
  const checked = (event.target as HTMLInputElement).checked;

  if (checked) {
    if (!this.selectedIds.includes(taskId)) {
      this.selectedIds.push(taskId);
    }
  } else {
    this.selectedIds = this.selectedIds.filter(id => id !== taskId);
  }
}

toggleSelectAll(event: Event): void {
  const checked = (event.target as HTMLInputElement).checked;

  if (checked) {
    this.selectedIds = this.paginatedTasks.map(task => task.id);
  } else {
    this.selectedIds = [];
  }
}

isChecked(taskId: number): boolean {
  return this.selectedIds.includes(taskId);
}



refresh(): void {
  this.searchText = '';

  this.currentPage = 1;

  this.pageSize = 10;
  this.taskService.getTasks().subscribe(tasks => {
    this.tasks = tasks;
    this.applyFilter(); 
  });
}

}
