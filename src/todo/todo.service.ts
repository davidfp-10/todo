import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.interface';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) throw new NotFoundException(`Todo dengan ID ${id} tidak ditemukan`);
    return todo;
  }

  create(title: string, status: string): Todo {
    const newTodo: Todo = {
      id: this.todos.length + 1,
      title,
      status,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, title: string, status: string): Todo {
    const todo = this.findOne(id);
    todo.title = title ?? todo.title;
    todo.status = status ?? todo.status;
    return todo;
  }

  remove(id: number): void {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException(`Todo dengan ID ${id} tidak ditemukan`);
    this.todos.splice(index, 1);
  }
}
