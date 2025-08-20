import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css']
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Output() toggle = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();
  @Output() edit = new EventEmitter<{ id: string; patch: Partial<Task> }>();

  editing = false;
  editTitle = '';
  editDescription = '';

  startEdit() {
    this.editing = true;
    this.editTitle = this.task.title;
    this.editDescription = this.task.description ?? '';
  }

  cancelEdit() {
    this.editing = false;
  }

  saveEdit() {
    const title = this.editTitle.trim();
    if (!title) return;
    this.edit.emit({ id: this.task.id, patch: { title, description: this.editDescription.trim() } });
    this.editing = false;
  }
}

