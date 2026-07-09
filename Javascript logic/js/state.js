export const state = {
  tasks: [],
  filters: {
    status: 'all',
    search: '',
    sortBy: 'newest',
  },
  editingTaskId: null,
  selectedTaskId: null,
};

export function initializeState(tasks = []) {
  state.tasks = Array.isArray(tasks) ? tasks : [];
  state.filters = {
    status: 'all',
    search: '',
    sortBy: 'newest',
  };
  state.editingTaskId = null;
  state.selectedTaskId = null;
}

export function addTaskToState(task) {
  state.tasks.unshift(task);
}

export function updateTaskInState(taskId, updates) {
  state.tasks = state.tasks.map((task) =>
    task.id === taskId ? { ...task, ...updates } : task,
  );
}

export function deleteTaskFromState(taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  if (state.selectedTaskId === taskId) {
    state.selectedTaskId = null;
  }
  if (state.editingTaskId === taskId) {
    state.editingTaskId = null;
  }
}

export function toggleTaskInState(taskId) {
  state.tasks = state.tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task,
  );
}

export function clearCompletedTasksFromState() {
  state.tasks = state.tasks.filter((task) => !task.completed);
}

export function setFilterStatus(status) {
  state.filters.status = status;
}

export function setSearchTerm(term) {
  state.filters.search = term;
}

export function setSortBy(sortBy) {
  state.filters.sortBy = sortBy;
}

export function setEditingTaskId(taskId) {
  state.editingTaskId = taskId;
}

export function clearEditingTaskId() {
  state.editingTaskId = null;
}

export function setSelectedTaskId(taskId) {
  state.selectedTaskId = taskId;
}

export function getActiveTaskCount() {
  return state.tasks.filter((task) => !task.completed).length;
}

export function getVisibleTasks() {
  const { status, search, sortBy } = state.filters;
  let visibleTasks = [...state.tasks];

  if (status === 'active') {
    visibleTasks = visibleTasks.filter((task) => !task.completed);
  } else if (status === 'completed') {
    visibleTasks = visibleTasks.filter((task) => task.completed);
  }

  const searchTerm = search.trim().toLowerCase();
  if (searchTerm) {
    visibleTasks = visibleTasks.filter((task) =>
      task.title.toLowerCase().includes(searchTerm),
    );
  }

  switch (sortBy) {
    case 'oldest':
      visibleTasks.sort((a, b) => a.createdAt - b.createdAt);
      break;
    case 'alphabetical':
      visibleTasks.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'priority':
      visibleTasks.sort((a, b) => {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      });
      break;
    case 'newest':
    default:
      visibleTasks.sort((a, b) => b.createdAt - a.createdAt);
  }

  return visibleTasks;
}
