import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entity/todo.entity';
import { CreateTodoDto } from './dtos/createTodos.dto';
import { UpdateTodoDto } from './dtos/updateTodos.dto';

@Injectable()
export class TodosService {
    constructor(
        @InjectRepository(Todo)
        private readonly todoRepository: Repository<Todo>,
    ) {}

    findAll(){
        return this.todoRepository.find();
    }

    async findOne(id: number): Promise<Todo> {
        const todo = await this.todoRepository.findOne({
            where: { id }
        });
        
        if (!todo) {
            throw new NotFoundException(`Todo with ID ${id} not found`);
        }
        
        return todo;
    }

    async create(createTodoDto: CreateTodoDto): Promise<Todo> {
        const newTodo = this.todoRepository.create(createTodoDto);
        return await this.todoRepository.save(newTodo);
    }

    async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
        const todo = await this.findOne(id);
        if(!todo) {
            throw new NotFoundException(`Todo with ID ${id} not found`);
        }
        if (updateTodoDto.title) todo.title = updateTodoDto.title;
        if (updateTodoDto.completed !== undefined) todo.completed = updateTodoDto.completed;
        return await this.todoRepository.save(todo);
    }

    async remove(id: number): Promise<void> {
        const todo = await this.findOne(id);
        await this.todoRepository.delete(todo);
    }
}
