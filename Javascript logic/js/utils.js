export function createTask(title, dueDate = '', priority = 'Medium') {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    completed: false,
    createdAt: Date.now(),
    dueDate,
    priority,
  };
}

export function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function validateTaskInput(title) {
  if (!title || !title.trim()) {
    return 'Task title is required.';
  }

  if (title.trim().length > 120) {
    return 'Task title must be 120 characters or fewer.';
  }

  return '';
}
