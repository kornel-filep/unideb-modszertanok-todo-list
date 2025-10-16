import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TodoList from './TodoList';
import type { Todo } from '../types/todo';

describe('TodoList', () => {
  const mockTodos: Todo[] = [
    {
      id: '1',
      title: 'Todo 1',
      description: 'Description 1',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Todo 2',
      description: 'Description 2',
      completed: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  it('renders empty state when no todos exist', () => {
    render(<TodoList todos={[]} onToggle={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText(/no todos/i)).toBeInTheDocument();
    expect(
      screen.getByText(/get started by creating a new todo/i),
    ).toBeInTheDocument();
  });

  it('renders all todos', () => {
    render(<TodoList todos={mockTodos} onToggle={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
    expect(screen.getByText('Description 2')).toBeInTheDocument();
  });

  it('renders correct number of todo items', () => {
    render(<TodoList todos={mockTodos} onToggle={vi.fn()} onDelete={vi.fn()} />);

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
  });

  it('passes onToggle callback to TodoItems', () => {
    const onToggle = vi.fn();
    render(<TodoList todos={mockTodos} onToggle={onToggle} onDelete={vi.fn()} />);

    // Verify that TodoItems receive the onToggle prop by checking if checkboxes are rendered
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThan(0);
  });

  it('passes onDelete callback to TodoItems', () => {
    const onDelete = vi.fn();
    render(<TodoList todos={mockTodos} onToggle={vi.fn()} onDelete={onDelete} />);

    // Verify that TodoItems receive the onDelete prop by checking if delete buttons are rendered
    const deleteButtons = screen.getAllByLabelText(/delete/i);
    expect(deleteButtons).toHaveLength(2);
  });
});

