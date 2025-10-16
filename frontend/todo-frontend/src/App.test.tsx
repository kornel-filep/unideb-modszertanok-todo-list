import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { todoApi } from './services/api';

// Mock the API
vi.mock('./services/api', () => ({
  todoApi: {
    getAllTodos: vi.fn(),
    createTodo: vi.fn(),
    updateTodo: vi.fn(),
    deleteTodo: vi.fn(),
  },
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the app title', () => {
    vi.mocked(todoApi.getAllTodos).mockResolvedValue([]);
    render(<App />);

    expect(screen.getByText('Todo List')).toBeInTheDocument();
  });

  it('loads and displays todos on mount', async () => {
    const mockTodos = [
      {
        id: '1',
        title: 'Test Todo',
        description: 'Test Description',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    vi.mocked(todoApi.getAllTodos).mockResolvedValue(mockTodos);
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Test Todo')).toBeInTheDocument();
    });
  });

  it('shows loading state while fetching todos', () => {
    vi.mocked(todoApi.getAllTodos).mockImplementation(
      () => new Promise(() => {}),
    );
    render(<App />);

    expect(screen.getByText(/loading todos/i)).toBeInTheDocument();
  });

  it('displays error when loading todos fails', async () => {
    vi.mocked(todoApi.getAllTodos).mockRejectedValue(new Error('Failed to load'));
    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText(/failed to load todos/i),
      ).toBeInTheDocument();
    });
  });

  it('creates a new todo when form is submitted', async () => {
    const user = userEvent.setup();
    const mockTodo = {
      id: '1',
      title: 'New Todo',
      description: 'New Description',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    vi.mocked(todoApi.getAllTodos).mockResolvedValue([]);
    vi.mocked(todoApi.createTodo).mockResolvedValue(mockTodo);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    });

    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, 'New Todo');
    await user.type(descriptionInput, 'New Description');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('New Todo')).toBeInTheDocument();
    });

    expect(todoApi.createTodo).toHaveBeenCalledWith({
      title: 'New Todo',
      description: 'New Description',
    });
  });

  it('shows error when creating todo fails', async () => {
    const user = userEvent.setup();

    vi.mocked(todoApi.getAllTodos).mockResolvedValue([]);
    vi.mocked(todoApi.createTodo).mockRejectedValue(new Error('Failed to create'));

    render(<App />);

    await waitFor(() => {
      expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    });

    const titleInput = screen.getByLabelText(/title/i);
    const submitButton = screen.getByRole('button', { name: /add todo/i });

    await user.type(titleInput, 'New Todo');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/failed to create todo/i)).toBeInTheDocument();
    });
  });

  it('displays completion count correctly', async () => {
    const mockTodos = [
      {
        id: '1',
        title: 'Todo 1',
        description: '',
        completed: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'Todo 2',
        description: '',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '3',
        title: 'Todo 3',
        description: '',
        completed: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    vi.mocked(todoApi.getAllTodos).mockResolvedValue(mockTodos);
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('2 of 3 completed')).toBeInTheDocument();
    });
  });

  it('shows "No todos yet" when there are no todos', async () => {
    vi.mocked(todoApi.getAllTodos).mockResolvedValue([]);
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('No todos yet')).toBeInTheDocument();
    });
  });
});

