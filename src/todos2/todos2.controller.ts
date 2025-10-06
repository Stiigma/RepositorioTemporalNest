import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Todos2Service } from './todos2.service';
import { CreateTodos2Dto } from './dto/create-todos2.dto';
import { UpdateTodos2Dto } from './dto/update-todos2.dto';

@Controller('todos2')
export class Todos2Controller {
  constructor(private readonly todos2Service: Todos2Service) {}

  @Post()
  create(@Body() createTodos2Dto: CreateTodos2Dto) {
    return this.todos2Service.create(createTodos2Dto);
  }

  @Get()
  findAll() {
    return this.todos2Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todos2Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodos2Dto: UpdateTodos2Dto) {
    return this.todos2Service.update(+id, updateTodos2Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todos2Service.remove(+id);
  }
}
