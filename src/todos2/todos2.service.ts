import { Injectable } from '@nestjs/common';
import { CreateTodos2Dto } from './dto/create-todos2.dto';
import { UpdateTodos2Dto } from './dto/update-todos2.dto';

@Injectable()
export class Todos2Service {
  create(createTodos2Dto: CreateTodos2Dto) {
    return 'This action adds a new todos2';
  }

  findAll() {
    return `This action returns all todos2`;
  }

  findOne(id: number) {
    return `This action returns a #${id} todos2`;
  }

  update(id: number, updateTodos2Dto: UpdateTodos2Dto) {
    return `This action updates a #${id} todos2`;
  }

  remove(id: number) {
    return `This action removes a #${id} todos2`;
  }
}
