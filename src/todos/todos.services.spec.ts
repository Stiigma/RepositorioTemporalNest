import { Test, TestingModule } from '@nestjs/testing';
import { TodosService } from './todos.service';
import { MockType, RepositoryMockFactory } from 'src/common/test-utils';
import { Todo } from './entity/todo.entity';
import { getRepositoryToken } from '@nestjs/typeorm/dist/common/typeorm.utils';
import { Repository } from 'typeorm';

describe('TodosService', () => {
  let service: TodosService;
  let repository: MockType<Repository<Todo>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodosService,
        {
          provide: getRepositoryToken(Todo),
          useFactory: RepositoryMockFactory
        }
      ],
    }).compile();

    service = module.get<TodosService>(TodosService);
    repository = module.get(getRepositoryToken(Todo));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of todos', async () => {
      const todos = [{ id: 1, title: 'Test Todo', completed: false }];
      expect(repository.find).toBeDefined();
      repository.find!.mockResolvedValue(todos);
      expect(await service.findAll()).toBe(todos);
      expect(repository.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single todo', async () => {
      const todo = { id: 1, title: 'Test Todo', completed: false };
      repository.findOne!.mockResolvedValue(todo);
      expect(await service.findOne(1)).toBe(todo);
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw NotFoundException when todo not found', async () => {
      repository.findOne!.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow('Todo with ID 999 not found');
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });
  });

  // Additional tests for create, update, and remove can be added here 

  describe('create', () => {
    it('should create a new todo', async () => {
      const createTodoDto = { title: 'Test Todo', completed: false };
      const createdTodo = { id: 1, title: 'Test Todo', completed: false };
      const savedTodo = { id: 1, title: 'Test Todo', completed: false };
      
      repository.create!.mockReturnValue(createdTodo);
      repository.save!.mockResolvedValue(savedTodo);
      
      const result = await service.create(createTodoDto);
      
      expect(result).toBe(savedTodo);
      expect(repository.create).toHaveBeenCalledWith(createTodoDto);
      expect(repository.save).toHaveBeenCalledWith(createdTodo);
    });

    it
  });

  describe('update', () => {
    it('should update an existing todo', async () => {
      const updateTodoDto = { title: 'Updated Todo', completed: true };
      const existingTodo = { id: 1, title: 'Test Todo', completed: false };
      const updatedTodo = { id: 1, title: 'Updated Todo', completed: true };
      
      repository.findOne!.mockResolvedValue(existingTodo);
      repository.save!.mockResolvedValue(updatedTodo);
      
      const result = await service.update(1, updateTodoDto);
      
      expect(result).toBe(updatedTodo);
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(repository.save).toHaveBeenCalledWith({
        id: 1,
        title: 'Updated Todo',
        completed: true
      });
    });
  });

  describe('remove', () => {
    it('should remove a todo', async () => {
      const todo = { id: 1, title: 'Test Todo', completed: false };
      
      repository.findOne!.mockResolvedValue(todo);
      repository.delete!.mockResolvedValue({ affected: 1, raw: {} });
      
      await service.remove(1);
      
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(repository.delete).toHaveBeenCalledWith(todo);
    });
  });

});
