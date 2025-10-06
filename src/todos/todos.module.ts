import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Todo } from './entity/todo.entity';
import { RepositoryMockFactory } from 'src/common/test-utils';

@Module({
  providers: [
    TodosService,
  ],
  controllers: [TodosController],
  imports: [TypeOrmModule.forFeature([Todo])],
  exports: [TodosService],
})
export class TodosModule {}
