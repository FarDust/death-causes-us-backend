import { Test, TestingModule } from '@nestjs/testing';
import { DeathCauseUseCaseService } from '../../use-cases/death-cause/death-cause.use-case';
import { DeathCausesController } from './death-causes.controller';

describe('DeathCausesController', () => {
  let controller: DeathCausesController;
  const deathCauses = {
    getDeathCauses: jest.fn(),
    getDeathCause: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DeathCausesController],
      providers: [{ provide: DeathCauseUseCaseService, useValue: deathCauses }],
    }).compile();

    controller = module.get<DeathCausesController>(DeathCausesController);
  });

  it('should return every death cause', async () => {
    const all = [{ id: '1' }, { id: '2' }];
    deathCauses.getDeathCauses.mockResolvedValue(all);

    await expect(controller.getDeathCauses()).resolves.toBe(all);
  });

  it('should return the death cause with the requested id', async () => {
    const one = { id: '7' };
    deathCauses.getDeathCause.mockResolvedValue(one);

    await expect(controller.getDeathCause('7')).resolves.toBe(one);
    expect(deathCauses.getDeathCause).toHaveBeenCalledWith('7');
  });
});
