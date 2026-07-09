import { initializeState } from './state.js';
import { loadFromLocalStorage } from './storage.js';
import { bindEvents } from './events.js';
import { renderApp } from './ui.js';

initializeState(loadFromLocalStorage());
bindEvents();
renderApp();
