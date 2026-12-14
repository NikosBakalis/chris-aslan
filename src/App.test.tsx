import { afterEach, expect, test } from 'vitest';
import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

test('renders the author biography on the home page', () => {
  render(<App />);
  expect(screen.getByText(/Chris Aslan was born in Turkey/)).toBeInTheDocument();
});

test('opens the tours page directly', () => {
  window.history.replaceState(null, '', '/tours');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Tours' })).toBeInTheDocument();
});

test('shows a message for unknown pages', () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});
