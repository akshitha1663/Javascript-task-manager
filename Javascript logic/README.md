# JavaScript Logic

A small client-side to-do list app built with vanilla JavaScript, HTML, and CSS.

## Overview

This project demonstrates a modular structure for a local-first task manager:

- `index.html` — app shell and markup for task entry, controls, and task list.
- `styles.css` — layout, typography, and component styling.
- `js/app.js` — app bootstrap: loads state, binds UI events, and renders the app.
- `js/events.js` — centralized event handling for task form submission, UI actions, search, filter, sort, and keyboard shortcuts.
- `js/state.js` — application state, task filtering, sorting, and mutable state helpers.
- `js/storage.js` — localStorage persistence for tasks.
- `js/ui.js` — rendering logic, DOM updates, task markup generation, and UI sync.
- `js/utils.js` — task creation, validation, formatting, and HTML escaping helpers.

## Features

- Add, edit, delete tasks
- Toggle task completion
- Search tasks by title
- Filter tasks by all / active / completed
- Sort tasks by newest, oldest, alphabetical, or priority
- Persist tasks in `localStorage`
- Keyboard shortcuts:
  - Enter to submit new tasks
  - Escape to cancel editing
  - Delete to remove selected task

## Getting Started

1. Open `index.html` in a browser.
2. Add a task using the form.
3. Use the search box, filter buttons, and sort menu to update the task list.
4. Tasks are saved automatically to browser `localStorage`.

## Development Notes

- The app uses modern ES modules, so open it from a local server if the browser blocks module loading from file URLs.
- `js/app.js` imports modules from the `js/` folder and initializes the app.
- `js/storage.js` uses `localStorage` under the key `vanilla-todo-list-state`.

## Recommended Improvements

- Add task details or notes fields.
- Support drag-and-drop ordering.
- Add a dark mode or theme toggle.
- Add mobile-friendly accessibility enhancements.
