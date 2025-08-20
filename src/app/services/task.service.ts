import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../../models/task.model';
import { createStorage } from './storage.service';

// TaskService demonstrates: BehaviorSubject (reactive), closures (storage), async/await, classes, optional chaining

@Injectable({ providedIn: 'root' })
export class TaskService {
  private storage = createStorage('angular_task_manager_v1'); // closure usage
  private _tasks$ = new BehaviorSubject<Task[]>(
    (this.storage.get() || []).map((t: any) => new Task(t))
  );
  tasks$ = this._tasks$.asObservable();

  constructor() {}

  // Mock async fetch using Promise + async/await
  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async mockFetchInitial(): Promise<Task[]> {
    await this.delay(250);
    const raw = this.storage.get();
    return (raw || []).map((t: any) => new Task(t));
  }

  async loadInitial() {
    const tasks = await this.mockFetchInitial();
    this._tasks$.next(tasks);
  }

  private persist(tasks: Task[]) {
    // use spread to clone objects before storing
    this.storage.set(tasks.map(t => ({ ...t })));
  }

  add(partial: Partial<Task>) {
    const newTask = new Task(partial);
    const next = [newTask, ...this._tasks$.getValue()];
    this._tasks$.next(next);
    this.persist(next);
  }

  update(id: string, patch: Partial<Task>) {
    // destructuring & object assignment
    const next = this._tasks$.getValue().map(t =>
      t.id === id ? Object.assign(new Task(t), { ...t, ...patch }) : t
    );
    this._tasks$.next(next);
    this.persist(next);
  }

  remove(id: string) {
    const next = this._tasks$.getValue().filter(t => t.id !== id);
    this._tasks$.next(next);
    this.persist(next);
  }

  toggle(id: string) {
    const next = this._tasks$.getValue().map(t => (t.id === id ? Object.assign(new Task(t), t).toggle() : t));
    this._tasks$.next(next);
    this.persist(next);
  }

  // optional chaining + nullish coalescing
  getPriority(id: string) {
    const t = this._tasks$.getValue().find(t => t.id === id);
    return t?.meta?.priority ?? 'normal';
  }

  clearAll() {
    this._tasks$.next([]);
    this.storage.clear();
  }
}
