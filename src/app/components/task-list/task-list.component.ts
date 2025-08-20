import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskService } from '../../services/task.service';
import { Task } from '../../../models/task.model';
import { filterFactory, sortByCreatedDesc, applyFilters, TaskFilter } from '../../utils/task.utils';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks$: Observable<Task[]>;
  filter: TaskFilter = 'ALL';
  filterOptions: TaskFilter[] = ['ALL', 'ACTIVE', 'COMPLETED'];

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  ngOnInit() {
    this.taskService.loadInitial();
  }

  getFiltered(tasks: Task[]) {
    const f = filterFactory(this.filter);
    return applyFilters(tasks, f, sortByCreatedDesc);
  }

  setFilter(f: TaskFilter) {
    this.filter = f;
  }

  addTask(payload: Partial<Task>) {
    this.taskService.add(payload);
  }

  toggleTask(id: string) {
    this.taskService.toggle(id);
  }

  deleteTask(id: string) {
    this.taskService.remove(id);
  }

  editTask(payload: { id: string; patch: Partial<Task> }) {
    this.taskService.update(payload.id, payload.patch);
  }

  clearAll() {
    if (confirm('Clear all tasks?')) this.taskService.clearAll();
  }
}

