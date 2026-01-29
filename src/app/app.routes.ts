import { Routes } from '@angular/router';
import { TaskListComponent } from './tasks/task-list/task-list.component';
import { TaskFormComponent } from './tasks/task-form/task-form.component';

export const routes: Routes = [

{path:'', redirectTo:'task-list', pathMatch:'full'},
{path:'task-list', component:TaskListComponent},
{path:'task-form', component:TaskFormComponent}
];
