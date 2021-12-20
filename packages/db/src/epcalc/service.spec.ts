import { Test, TestingModule } from '@nestjs/testing';
import { PLService, FormulaService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { PowerLevel, Formula } from './schema';
import { Model } from 'mongoose';

describe('FormulaService', () => {
  let service: FormulaService;
  let model: Model<Formula>;

  const formulas = [
    {
      formula: '1 + 1',
      name: 'test',
    },
    {
      formula: '1 + 1',
      name: 'test2',
    },
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FormulaService,
        {
          provide: getModelToken('Formula'),
          useValue: {
            new: jest.fn().mockReturnValue(formulas[0]),
            constructor: jest.fn().mockResolvedValue(formulas[0]),
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
            findOneAndUpdate: jest.fn(),
            findOneAndDelete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<FormulaService>(FormulaService);
    model = module.get<Model<Formula>>(getModelToken('Formula'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should return all formulas', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(formulas),
    } as any);
    const result = await service.findAll();
    expect(result).toEqual(formulas);
  });

  it('should create a formula', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() =>
      Promise.resolve({
        formula: '1 + 1',
        name: 'test',
      }),
    );
    const newFormula = await service.create({
      formula: '1 + 1',
      name: 'test',
    });
    expect(newFormula).toEqual(formulas[0]);
  });

  it('should update a formula', async () => {
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(formulas[0]),
    } as any);
    const updatedFormula = await service.update('test', {
      formula: '1 + 1',
      name: 'test',
    });
    expect(updatedFormula).toEqual(formulas[0]);
  });

  it('should delete a formula', async () => {
    jest.spyOn(model, 'findOneAndDelete').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(formulas[0]),
    } as any);
    const deletedFormula = await service.delete('test');
    expect(deletedFormula).toEqual(formulas[0]);
  });

  it('should evaluate a formula', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(formulas[0]),
    } as any);
    const result = await service.evaluateByName('test', formulas[0], 1, 1);
    expect(result).toEqual(2);
  });
});

describe('PLService', () => {
  let service: PLService;
  let model: Model<PowerLevel>;

  const PLs = [
    {
      name: 'test',
      value: 1,
      localized: 'test',
    },
    {
      name: 'test2',
      value: 2,
      localized: 'test2',
    },
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PLService,
        {
          provide: getModelToken('PL'),
          useValue: {
            new: jest.fn().mockReturnValue(PLs[0]),
            constructor: jest.fn().mockResolvedValue(PLs[0]),
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
            findOneAndUpdate: jest.fn(),
            findOneAndDelete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PLService>(PLService);
    model = module.get<Model<PowerLevel>>(getModelToken('PL'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should return all power levels', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(PLs),
    } as any);
    const result = await service.findAll();
    expect(result).toEqual(PLs);
  });

  it('should create a power level', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() =>
      Promise.resolve({
        name: 'test',
        value: 1,
        localized: 'test',
      }),
    );
    const newPL = await service.create({
      name: 'test',
      value: 1,
      localized: 'test',
    });
    expect(newPL).toEqual(PLs[0]);
  });

  it('should update a power level', async () => {
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(PLs[0]),
    } as any);
    const updatedPL = await service.update('test', {
      name: 'test',
      value: 1,
      localized: 'test',
    });
    expect(updatedPL).toEqual(PLs[0]);
  });

  it('should delete a power level', async () => {
    jest.spyOn(model, 'findOneAndDelete').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(PLs[0]),
    } as any);
    const deletedPL = await service.delete('test');
    expect(deletedPL).toEqual(PLs[0]);
  });
});
