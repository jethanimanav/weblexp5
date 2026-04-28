import { render, screen } from '@testing-library/react';
import App from './App';

test('renders user details form heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/user details form/i);
  expect(headingElement).toBeInTheDocument();
});
