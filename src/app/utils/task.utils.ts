// Utilities demonstrating higher-order functions, array methods, arrow functions

export type TaskFilter = 'ALL' | 'ACTIVE' | 'COMPLETED';

export const filterFactory = (filter: TaskFilter) => (tasks: any[]) => {
  switch (filter) {
    case 'ACTIVE':
      return tasks.filter(t => !t.completed);
    case 'COMPLETED':
      return tasks.filter(t => t.completed);
    default:
      return tasks;
  }
};

export const sortByCreatedDesc = (tasks: any[]) =>
  [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

// Compose multiple filter/sort functions using reduce
export const applyFilters = (tasks: any[], ...fns: ((tasks: any[]) => any[])[]) =>
  fns.reduce((acc, fn) => fn(acc), tasks);
