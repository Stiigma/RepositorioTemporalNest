import { Test, TestingModule } from '@nestjs/testing';
import { Todos2Service } from './todos2.service';

describe('Todos2Service', () => {
  let service: Todos2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Todos2Service],
    }).compile();

    service = module.get<Todos2Service>(Todos2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
