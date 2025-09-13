import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import InputField from '../InputField';

describe('InputField', () => {
  it('renders with placeholder', () => {
    render(<InputField placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<InputField label="Test Label" />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
  });

  it('renders with helper text', () => {
    render(<InputField helperText="Helper text" />);
    expect(screen.getByText('Helper text')).toBeInTheDocument();
  });

  it('renders with error message', () => {
    render(<InputField errorMessage="Error message" invalid />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });

  it('handles value changes', () => {
    const handleChange = jest.fn();
    render(<InputField onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test value' } });
    
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('renders as disabled when disabled prop is true', () => {
    render(<InputField disabled />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('renders clear button when showClearButton is true and has value', () => {
    const handleChange = jest.fn();
    render(<InputField value="test" showClearButton onChange={handleChange} />);
    expect(screen.getByLabelText('Clear input')).toBeInTheDocument();
  });

  it('renders password toggle when showPasswordToggle is true', () => {
    render(<InputField type="password" showPasswordToggle />);
    expect(screen.getByLabelText('Show password')).toBeInTheDocument();
  });

  it('shows required asterisk when required is true', () => {
    render(<InputField label="Required Field" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(<InputField size="sm" />);
    let input = screen.getByRole('textbox');
    expect(input).toHaveClass('text-sm');

    rerender(<InputField size="lg" />);
    input = screen.getByRole('textbox');
    expect(input).toHaveClass('text-lg');
  });

  it('applies correct variant classes', () => {
    const { rerender } = render(<InputField variant="filled" />);
    let input = screen.getByRole('textbox');
    expect(input).toHaveClass('bg-gray-50');

    rerender(<InputField variant="ghost" />);
    input = screen.getByRole('textbox');
    expect(input).toHaveClass('bg-transparent');
  });
});
