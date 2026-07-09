import { state, getActiveTaskCount, getVisibleTasks, clearEditingTaskId, setEditingTaskId, setSelectedTaskId, clearCompletedTasksFromState, toggleTaskInState, deleteTaskFromState, updateTaskInState } from './state.js';
import { saveToLocalStorage } from './storage.js';
import { escapeHtml, formatDateTime, validateTaskInput } from './utils.js';

const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const taskCounter = document.getElementById('task-counter');
const formError = document.getElementById('form-error');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');

export function renderApp() {
  renderTasks();
  renderCounter();
  renderEmptyState();
  syncControls();
}

export function renderTasks() {
  const visibleTasks = getVisibleTasks();
  if (!taskList) {
    return;
  }

  taskList.innerHTML = '';

  if (!visibleTasks.length) {
    taskList.innerHTML = '';
    return;
  }

  const fragment = document.createDocumentFragment();
  visibleTasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task));
  });
  taskList.appendChild(fragment);
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = `task-item ${task.completed ? 'completed' : ''}`;
  li.dataset.taskId = task.id;

  if (state.editingTaskId === task.id) {
    li.innerHTML = createEditMarkup(task);
  } else {
    li.innerHTML = createTaskMarkup(task);
  }

  return li;
}

function createTaskMarkup(task) {
  const priorityClass = `priority-${task.priority.toLowerCase()}`;
  return `
    <div class="task-main">
      <button class="task-toggle ${task.completed ? 'completed' : ''}" type="button" data-action="toggle" aria-label="Toggle task complete" aria-pressed="${task.completed}"></button>
      <div class="task-body">
        <div class="task-title">${escapeHtml(task.title)}</div>
        <div class="task-meta">
          <span class="task-badge">Created ${formatDateTime(task.createdAt)}</span>
          ${task.dueDate ? `<span class="task-badge">Due ${task.dueDate}</span>` : ''}
          <span class="task-badge ${priorityClass}">${escapeHtml(task.priority)} priority</span>
        </div>
      </div>
    </div>
    <div class="task-actions">
      <button class="icon-btn" type="button" data-action="edit">Edit</button>
      <button class="icon-btn danger" type="button" data-action="delete">Delete</button>
    </div>
  `;
}

function createEditMarkup(task) {
  return `
    <form class="task-edit-form" data-action="save-edit">
      <div class="input-row">
        <div class="input-group">
          <label for="edit-title-${task.id}">Task</label>
          <input id="edit-title-${task.id}" name="title" type="text" maxlength="120" value="${escapeHtml(task.title)}" required />
        </div>
        <div class="input-group">
          <label for="edit-priority-${task.id}">Priority</label>
          <select id="edit-priority-${task.id}" name="priority">
            <option value="Low" ${task.priority === 'Low' ? 'selected' : ''}>Low</option>
            <option value="Medium" ${task.priority === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="High" ${task.priority === 'High' ? 'selected' : ''}>High</option>
          </select>
        </div>
      </div>
      <div class="input-row">
        <div class="input-group">
          <label for="edit-due-date-${task.id}">Due date</label>
          <input id="edit-due-date-${task.id}" name="dueDate" type="date" value="${task.dueDate || ''}" />
        </div>
        <div class="edit-actions">
          <button class="btn btn-secondary" type="submit">Save</button>
          <button class="btn btn-secondary" type="button" data-action="cancel-edit">Cancel</button>
        </div>
      </div>
    </form>
  `;
}

export function renderCounter() {
  if (taskCounter) {
    taskCounter.textContent = `${getActiveTaskCount()} item${getActiveTaskCount() === 1 ? '' : 's'} left`;
  }
}

export function renderEmptyState() {
  if (!emptyState) {
    return;
  }

  const visibleTasks = getVisibleTasks();
  if (visibleTasks.length === 0) {
    const message = state.tasks.length === 0
      ? 'No tasks yet. Add your first task above.'
      : 'No tasks match the current filter or search.';
    emptyState.hidden = false;
    emptyState.textContent = message;
  } else {
    emptyState.hidden = true;
    emptyState.textContent = '';
  }
}

export function showFormError(message) {
  if (formError) {
    formError.textContent = message;
  }
}

export function clearFormError() {
  if (formError) {
    formError.textContent = '';
  }
}

export function syncControls() {
  if (searchInput) {
    searchInput.value = state.filters.search;
  }
  if (sortSelect) {
    sortSelect.value = state.filters.sortBy;
  }
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === state.filters.status);
  });
}

export function setEditingTask(taskId) {
  setEditingTaskId(taskId);
  renderApp();
}

export function cancelEditingTask() {
  clearEditingTaskId();
  renderApp();
}

export function selectTask(taskId) {
  setSelectedTaskId(taskId);
}

export function persistState() {
  saveToLocalStorage(state.tasks);
}

export function updateTask(taskId, updates) {
  updateTaskInState(taskId, updates);
  persistState();
  renderApp();
}

export function toggleTask(taskId) {
  toggleTaskInState(taskId);
  persistState();
  renderApp();
}

export function deleteTask(taskId) {
  deleteTaskFromState(taskId);
  persistState();
  renderApp();
}

export function clearCompletedTasks() {
  clearCompletedTasksFromState();
  persistState();
  renderApp();
}
