import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders demo page', () => {
  render(<App />);
  const demoTitle = screen.getByText(/React Components Demo/i);
  expect(demoTitle).toBeInTheDocument();
});
