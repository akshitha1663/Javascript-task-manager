import { state, addTaskToState, clearEditingTaskId, setFilterStatus, setSearchTerm, setSortBy, setEditingTaskId } from './state.js';
import { createTask, validateTaskInput } from './utils.js';
import {
  cancelEditingTask,
  clearCompletedTasks,
  clearFormError,
  deleteTask,
  persistState,
  renderApp,
  selectTask,
  setEditingTask,
  showFormError,
  toggleTask,
  updateTask,
} from './ui.js';

const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const dueDateInput = document.getElementById('task-due-date');
const prioritySelect = document.getElementById('task-priority');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const clearCompletedButton = document.getElementById('clear-completed');

export function bindEvents() {
  form?.addEventListener('submit', handleAddTask);
  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('submit', handleDocumentSubmit);
  document.addEventListener('keydown', handleDocumentKeydown);
  searchInput?.addEventListener('input', handleSearchInput);
  sortSelect?.addEventListener('change', handleSortChange);
  clearCompletedButton?.addEventListener('click', handleClearCompleted);
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      setFilterStatus(button.dataset.filter || 'all');
      renderApp();
    });
  });
}

function handleAddTask(event) {
  event.preventDefault();
  const title = titleInput?.value || '';
  const dueDate = dueDateInput?.value || '';
  const priority = prioritySelect?.value || 'Medium';
  const validationMessage = validateTaskInput(title);

  if (validationMessage) {
    showFormError(validationMessage);
    titleInput?.focus();
    return;
  }

  const task = createTask(title, dueDate, priority);
  addTaskToState(task);
  persistState();
  renderApp();
  form?.reset();
  clearFormError();
  titleInput?.focus();
}

function handleDocumentClick(event) {
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) {
    return;
  }

  const action = actionButton.dataset.action;
  const taskItem = actionButton.closest('.task-item');
  const taskId = taskItem?.dataset.taskId;

  if (!taskId) {
    return;
  }

  selectTask(taskId);

  if (action === 'toggle') {
    toggleTask(taskId);
    return;
  }

  if (action === 'edit') {
    setEditingTask(taskId);
    return;
  }

  if (action === 'delete') {
    deleteTask(taskId);
    return;
  }

  if (action === 'cancel-edit') {
    cancelEditingTask();
    return;
  }
}

function handleDocumentSubmit(event) {
  const formElement = event.target.closest('.task-edit-form');
  if (!formElement) {
    return;
  }

  const taskItem = formElement.closest('.task-item');
  const taskId = taskItem?.dataset.taskId;
  if (!taskId) {
    return;
  }

  handleEditSubmit(event, taskId);
}

function handleEditSubmit(event, taskId) {
  event.preventDefault();
  const formElement = event.target.closest('.task-edit-form');
  const titleInputElement = formElement?.querySelector('input[name="title"]');
  const dueDateElement = formElement?.querySelector('input[name="dueDate"]');
  const priorityElement = formElement?.querySelector('select[name="priority"]');
  const validationMessage = validateTaskInput(titleInputElement?.value || '');

  if (validationMessage) {
    showFormError(validationMessage);
    titleInputElement?.focus();
    return;
  }

  updateTask(taskId, {
    title: titleInputElement?.value.trim() || '',
    dueDate: dueDateElement?.value || '',
    priority: priorityElement?.value || 'Medium',
  });
  clearEditingTaskId();
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape') {
    if (state.editingTaskId) {
      cancelEditingTask();
      event.preventDefault();
    }
  }

  if (event.key === 'Delete' && state.selectedTaskId) {
    deleteTask(state.selectedTaskId);
    event.preventDefault();
  }

  if (event.key === 'Enter' && document.activeElement?.id === 'task-title') {
    handleAddTask(event);
  }
}

function handleSearchInput(event) {
  setSearchTerm(event.target.value);
  renderApp();
}

function handleSortChange(event) {
  setSortBy(event.target.value);
  renderApp();
}

function handleClearCompleted() {
  clearCompletedTasks();
}
