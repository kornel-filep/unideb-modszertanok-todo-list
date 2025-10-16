import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodoService],
    }).compile();

    service = module.get<TodoService>(TodoService);
  });

  afterEach(() => {
    service.removeAll();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new todo', () => {
      const createTodoDto: CreateTodoDto = {
        title: 'Test Todo',
        description: 'Test Description',
      };

      const todo = service.create(createTodoDto);

      expect(todo).toBeDefined();
      expect(todo.id).toBe('1');
      expect(todo.title).toBe('Test Todo');
      expect(todo.description).toBe('Test Description');
      expect(todo.completed).toBe(false);
      expect(todo.createdAt).toBeInstanceOf(Date);
      expect(todo.updatedAt).toBeInstanceOf(Date);
    });

    it('should create a todo without description', () => {
      const createTodoDto: CreateTodoDto = {
        title: 'Test Todo',
      };

      const todo = service.create(createTodoDto);

      expect(todo.description).toBe('');
    });

    it('should increment id for each new todo', () => {
      const todo1 = service.create({ title: 'Todo 1' });
      const todo2 = service.create({ title: 'Todo 2' });

      expect(todo1.id).toBe('1');
      expect(todo2.id).toBe('2');
    });
  });

  describe('findAll', () => {
    it('should return an empty array when no todos exist', () => {
      const todos = service.findAll();
      expect(todos).toEqual([]);
    });

    it('should return all todos', () => {
      service.create({ title: 'Todo 1' });
      service.create({ title: 'Todo 2' });

      const todos = service.findAll();

      expect(todos).toHaveLength(2);
      expect(todos[0].title).toBe('Todo 1');
      expect(todos[1].title).toBe('Todo 2');
    });
  });

  describe('findOne', () => {
    it('should return a todo by id', () => {
      const created = service.create({ title: 'Test Todo' });
      const found = service.findOne(created.id);

      expect(found).toEqual(created);
    });

    it('should throw NotFoundException when todo does not exist', () => {
      expect(() => service.findOne('999')).toThrow(NotFoundException);
      expect(() => service.findOne('999')).toThrow(
        'Todo with ID 999 not found',
      );
    });
  });

  describe('update', () => {
    it('should update a todo', () => {
      const created = service.create({ title: 'Original Title' });
      const updateTodoDto: UpdateTodoDto = {
        title: 'Updated Title',
        completed: true,
      };

      const updated = service.update(created.id, updateTodoDto);

      expect(updated.title).toBe('Updated Title');
      expect(updated.completed).toBe(true);
      expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(
        created.updatedAt.getTime(),
      );
    });

    it('should partially update a todo', () => {
      const created = service.create({
        title: 'Original Title',
        description: 'Original Description',
      });
      const updateTodoDto: UpdateTodoDto = {
        completed: true,
      };

      const updated = service.update(created.id, updateTodoDto);

      expect(updated.title).toBe('Original Title');
      expect(updated.description).toBe('Original Description');
      expect(updated.completed).toBe(true);
    });

    it('should throw NotFoundException when todo does not exist', () => {
      expect(() => service.update('999', { title: 'Test' })).toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove a todo', () => {
      const created = service.create({ title: 'Test Todo' });
      service.remove(created.id);

      expect(() => service.findOne(created.id)).toThrow(NotFoundException);
    });

    it('should throw NotFoundException when todo does not exist', () => {
      expect(() => service.remove('999')).toThrow(NotFoundException);
    });
  });

  describe('removeAll', () => {
    it('should remove all todos and reset id counter', () => {
      service.create({ title: 'Todo 1' });
      service.create({ title: 'Todo 2' });

      service.removeAll();

      expect(service.findAll()).toEqual([]);

      const newTodo = service.create({ title: 'New Todo' });
      expect(newTodo.id).toBe('1');
    });
  });
});

