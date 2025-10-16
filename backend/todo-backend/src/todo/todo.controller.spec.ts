import { Test, TestingModule } from '@nestjs/testing';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

describe('TodoController', () => {
  let controller: TodoController;
  let service: TodoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoController],
      providers: [TodoService],
    }).compile();

    controller = module.get<TodoController>(TodoController);
    service = module.get<TodoService>(TodoService);
  });

  afterEach(() => {
    service.removeAll();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new todo', () => {
      const createTodoDto: CreateTodoDto = {
        title: 'Test Todo',
        description: 'Test Description',
      };

      const result = controller.create(createTodoDto);

      expect(result).toBeDefined();
      expect(result.title).toBe('Test Todo');
      expect(result.description).toBe('Test Description');
    });
  });

  describe('findAll', () => {
    it('should return an array of todos', () => {
      service.create({ title: 'Todo 1' });
      service.create({ title: 'Todo 2' });

      const result = controller.findAll();

      expect(result).toHaveLength(2);
    });
  });

  describe('findOne', () => {
    it('should return a single todo', () => {
      const created = service.create({ title: 'Test Todo' });

      const result = controller.findOne(created.id);

      expect(result).toEqual(created);
    });
  });

  describe('update', () => {
    it('should update a todo', () => {
      const created = service.create({ title: 'Original' });
      const updateTodoDto: UpdateTodoDto = {
        title: 'Updated',
      };

      const result = controller.update(created.id, updateTodoDto);

      expect(result.title).toBe('Updated');
    });
  });

  describe('remove', () => {
    it('should remove a todo', () => {
      const created = service.create({ title: 'Test Todo' });

      controller.remove(created.id);

      expect(() => service.findOne(created.id)).toThrow();
    });
  });
});

