import { Test, TestingModule } from '@nestjs/testing';
import { Todos2Controller } from './todos2.controller';
import { Todos2Service } from './todos2.service';

describe('Todos2Controller', () => {
  let controller: Todos2Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Todos2Controller],
      providers: [Todos2Service],
    }).compile();

    controller = module.get<Todos2Controller>(Todos2Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
