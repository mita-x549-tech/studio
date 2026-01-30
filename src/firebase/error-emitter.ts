import { EventEmitter } from 'events';

// Node.js's EventEmitter is used for its simplicity and robustness.
// It's a lightweight and well-tested solution for event-driven patterns.
export const errorEmitter = new EventEmitter();
