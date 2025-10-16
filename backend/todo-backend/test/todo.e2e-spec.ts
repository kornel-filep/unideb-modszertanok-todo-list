import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { TodoService } from './../src/todo/todo.service';

describe('TodoController (e2e)', () => {
  let app: INestApplication<App>;
  let todoService: TodoService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    todoService = moduleFixture.get<TodoService>(TodoService);
    await app.init();
  });

  afterEach(async () => {
    todoService.removeAll();
    await app.close();
  });

  describe('/todos (POST)', () => {
    it('should create a new todo', () => {
      return request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Test Todo',
          description: 'Test Description',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.title).toBe('Test Todo');
          expect(res.body.description).toBe('Test Description');
          expect(res.body.completed).toBe(false);
          expect(res.body.id).toBeDefined();
        });
    });

    it('should create a todo without description', () => {
      return request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Test Todo',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.title).toBe('Test Todo');
          expect(res.body.description).toBe('');
        });
    });
  });

  describe('/todos (GET)', () => {
    it('should return empty array when no todos exist', () => {
      return request(app.getHttpServer())
        .get('/todos')
        .expect(200)
        .expect([]);
    });

    it('should return all todos', async () => {
      await request(app.getHttpServer()).post('/todos').send({
        title: 'Todo 1',
      });
      await request(app.getHttpServer()).post('/todos').send({
        title: 'Todo 2',
      });

      return request(app.getHttpServer())
        .get('/todos')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[0].title).toBe('Todo 1');
          expect(res.body[1].title).toBe('Todo 2');
        });
    });
  });

  describe('/todos/:id (GET)', () => {
    it('should return a single todo', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Test Todo',
        });

      const todoId = createResponse.body.id;

      return request(app.getHttpServer())
        .get(`/todos/${todoId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(todoId);
          expect(res.body.title).toBe('Test Todo');
        });
    });

    it('should return 404 for non-existent todo', () => {
      return request(app.getHttpServer()).get('/todos/999').expect(404);
    });
  });

  describe('/todos/:id (PATCH)', () => {
    it('should update a todo', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Original Title',
        });

      const todoId = createResponse.body.id;

      return request(app.getHttpServer())
        .patch(`/todos/${todoId}`)
        .send({
          title: 'Updated Title',
          completed: true,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.title).toBe('Updated Title');
          expect(res.body.completed).toBe(true);
        });
    });

    it('should partially update a todo', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Original Title',
          description: 'Original Description',
        });

      const todoId = createResponse.body.id;

      return request(app.getHttpServer())
        .patch(`/todos/${todoId}`)
        .send({
          completed: true,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.title).toBe('Original Title');
          expect(res.body.description).toBe('Original Description');
          expect(res.body.completed).toBe(true);
        });
    });

    it('should return 404 for non-existent todo', () => {
      return request(app.getHttpServer())
        .patch('/todos/999')
        .send({
          title: 'Updated',
        })
        .expect(404);
    });
  });

  describe('/todos/:id (DELETE)', () => {
    it('should delete a todo', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({
          title: 'Test Todo',
        });

      const todoId = createResponse.body.id;

      await request(app.getHttpServer())
        .delete(`/todos/${todoId}`)
        .expect(204);

      return request(app.getHttpServer()).get(`/todos/${todoId}`).expect(404);
    });

    it('should return 404 for non-existent todo', () => {
      return request(app.getHttpServer()).delete('/todos/999').expect(404);
    });
  });
});

