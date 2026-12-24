import { Test, TestingModule } from '@nestjs/testing';
import { IDataServices } from '../../core';
import { DeathCauseUseCaseService } from './death-cause.use-case';

describe('DeathCauseUseCaseService', () => {
  let service: DeathCauseUseCaseService;
  const deathCauses = { getAll: jest.fn(), get: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeathCauseUseCaseService,
        { provide: IDataServices, useValue: { deathCauses } },
      ],
    }).compile();

    service = module.get<DeathCauseUseCaseService>(DeathCauseUseCaseService);
  });

  it('should read every death cause without a filter', async () => {
    const all = [{ id: '1' }, { id: '2' }];
    deathCauses.getAll.mockResolvedValue(all);

    await expect(service.getDeathCauses()).resolves.toBe(all);
    expect(deathCauses.getAll).toHaveBeenCalledWith();
  });

  it('should read one death cause by id', async () => {
    const one = { id: '7' };
    deathCauses.get.mockResolvedValue(one);

    await expect(service.getDeathCause('7')).resolves.toBe(one);
    expect(deathCauses.get).toHaveBeenCalledWith('7');
  });

  it('should filter death causes by the disease that caused them', async () => {
    const causes = [{ id: '3', causeId: '7' }];
    deathCauses.getAll.mockResolvedValue(causes);

    await expect(service.getDeathCauseByDiseaseId('7')).resolves.toBe(causes);
    expect(deathCauses.getAll).toHaveBeenCalledWith(
      { causeId: '7' },
      'causeId',
    );
  });
});
