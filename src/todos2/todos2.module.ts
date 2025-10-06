import { Module } from '@nestjs/common';
import { Todos2Service } from './todos2.service';
import { Todos2Controller } from './todos2.controller';

@Module({
  controllers: [Todos2Controller],
  providers: [Todos2Service],
})
export class Todos2Module {}
