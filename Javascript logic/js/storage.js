const STORAGE_KEY = 'vanilla-todo-list-state';

export function loadFromLocalStorage() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      return [];
    }

    const parsed = JSON.parse(serialized);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Unable to load tasks from localStorage.', error);
    return [];
  }
}

export function saveToLocalStorage(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.warn('Unable to save tasks to localStorage.', error);
    return false;
  }
}
