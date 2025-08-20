import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  title = '';
  description = '';

  @Output() create = new EventEmitter<Partial<Task>>();

  submit() {
    const trimmed = this.title.trim();
    if (!trimmed) return;
    // event emitter callback usage
    this.create.emit({ title: trimmed, description: this.description.trim() });
    this.title = '';
    this.description = '';
  }
}
