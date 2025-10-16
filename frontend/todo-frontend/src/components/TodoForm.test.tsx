import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from './TodoForm';

describe('TodoForm', () => {
  it('renders form with title and description inputs', () => {
    render(<TodoForm onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add todo/i })).toBeInTheDocument();
  });

  it('calls onSubmit with title and description when form is submitted', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TodoForm onSubmit={onSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, 'Test Todo');
    await user.type(descriptionInput, 'Test Description');
    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledWith('Test Todo', 'Test Description');
  });

  it('clears form after submission', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TodoForm onSubmit={onSubmit} />);

    const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement;
    const descriptionInput = screen.getByLabelText(/description/i) as HTMLTextAreaElement;
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, 'Test Todo');
    await user.type(descriptionInput, 'Test Description');
    await user.click(submitButton);

    expect(titleInput.value).toBe('');
    expect(descriptionInput.value).toBe('');
  });

  it('trims whitespace from inputs', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TodoForm onSubmit={onSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, '  Test Todo  ');
    await user.type(descriptionInput, '  Test Description  ');
    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledWith('Test Todo', 'Test Description');
  });

  it('does not submit when title is empty or only whitespace', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TodoForm onSubmit={onSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    // Try to submit with empty title
    await user.click(submitButton);
    expect(onSubmit).not.toHaveBeenCalled();

    // Try to submit with whitespace only
    await user.type(titleInput, '   ');
    await user.click(submitButton);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits with empty description', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TodoForm onSubmit={onSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, 'Test Todo');
    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledWith('Test Todo', '');
  });
});

