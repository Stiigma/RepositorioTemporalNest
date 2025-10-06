import { PartialType } from '@nestjs/swagger';
import { CreateTodos2Dto } from './create-todos2.dto';

export class UpdateTodos2Dto extends PartialType(CreateTodos2Dto) {}
