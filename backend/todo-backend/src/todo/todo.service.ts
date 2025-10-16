import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  private todos: Map<string, Todo> = new Map();
  private currentId = 1;

  create(createTodoDto: CreateTodoDto): Todo {
    const id = (this.currentId++).toString();
    const todo = new Todo({
      id,
      title: createTodoDto.title,
      description: createTodoDto.description || '',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    this.todos.set(id, todo);
    return todo;
  }

  findAll(): Todo[] {
    return Array.from(this.todos.values());
  }

  findOne(id: string): Todo {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }

  update(id: string, updateTodoDto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    
    const updatedTodo = new Todo({
      ...todo,
      ...updateTodoDto,
      updatedAt: new Date(),
    });
    
    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  remove(id: string): void {
    const todo = this.findOne(id);
    this.todos.delete(id);
  }

  removeAll(): void {
    this.todos.clear();
    this.currentId = 1;
  }
}

