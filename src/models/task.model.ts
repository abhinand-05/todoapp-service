export class Task {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    createdAt: string;
    meta?: { priority?: 'low' | 'normal' | 'high' };
  
    constructor(params: Partial<Task> = {}) {
      // destructuring + defaults
      const {
        id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        title = '',
        description = '',
        completed = false,
        createdAt = new Date().toISOString(),
        meta = {}
      } = params;
  
      this.id = id;
      this.title = title;
      this.description = description;
      this.completed = completed;
      this.createdAt = createdAt;
      this.meta = meta;
    }
  
    toggle() {
      this.completed = !this.completed;
      return this;
    }
  }
  