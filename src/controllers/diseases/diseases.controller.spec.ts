import { Test, TestingModule } from '@nestjs/testing';
import { DeathCauseUseCaseService } from '../../use-cases/death-cause/death-cause.use-case';
import { DiseaseUseCaseService } from '../../use-cases/disease/disease.use-case';
import { DiseasesController } from './diseases.controller';

describe('DiseasesController', () => {
  let controller: DiseasesController;
  const deathCauses = { getDeathCauseByDiseaseId: jest.fn() };
  const diseases = { getDiseases: jest.fn(), getDisease: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DiseasesController],
      providers: [
        { provide: DeathCauseUseCaseService, useValue: deathCauses },
        { provide: DiseaseUseCaseService, useValue: diseases },
      ],
    }).compile();

    controller = module.get<DiseasesController>(DiseasesController);
  });

  it('should return every disease', async () => {
    const all = [{ id: '1' }, { id: '2' }];
    diseases.getDiseases.mockResolvedValue(all);

    await expect(controller.getDiseases()).resolves.toBe(all);
  });

  it('should return the disease with the requested id', async () => {
    const one = { id: '7' };
    diseases.getDisease.mockResolvedValue(one);

    await expect(controller.getDisease('7')).resolves.toBe(one);
    expect(diseases.getDisease).toHaveBeenCalledWith('7');
  });

  it('should return the death causes of the requested disease', async () => {
    const causes = [{ id: '3', causeId: '7' }];
    deathCauses.getDeathCauseByDiseaseId.mockResolvedValue(causes);

    await expect(controller.getDeathCausesByDiseaseId('7')).resolves.toBe(
      causes,
    );
    expect(deathCauses.getDeathCauseByDiseaseId).toHaveBeenCalledWith('7');
  });
});
