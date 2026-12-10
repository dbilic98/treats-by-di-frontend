import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// jsdom does not implement scrolling; provide inert implementations so route
// managers and product highlighting can run in tests without noise.
Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true });

if (typeof Element.prototype.scrollIntoView !== 'function') {
  Element.prototype.scrollIntoView = () => {};
}

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.title = '';
});
