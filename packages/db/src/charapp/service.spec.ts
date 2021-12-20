import { Test, TestingModule } from '@nestjs/testing';
import { ClassService, SubclassService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { Class, Subclass } from './schema';
import { Model } from 'mongoose';

const classes = [
  {
    _id: 'test',
    type: 'Human',
    name: 'Test',
    description: 'Test',
    hidden: true,
    subclasses: [
      {
        name: 'Test',
        description: 'Test',
        hidden: true,
      },
    ],
  },
  {
    _id: 'test2',
    type: 'Human',
    name: 'Test2',
    description: 'Test2',
    hidden: true,
    subclasses: [
      {
        name: 'Test2',
        description: 'Test2',
        hidden: true,
      },
    ],
  },
];

describe('ClassService', () => {
  let service: ClassService;
  let model: Model<Class>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClassService,
        {
          provide: getModelToken('Class'),
          useValue: {
            new: jest.fn().mockReturnValue(classes[0]),
            constructor: jest.fn().mockResolvedValue(classes[0]),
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

    service = module.get<ClassService>(ClassService);
    model = module.get<Model<Class>>(getModelToken('Class'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find one class', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(classes[0]),
    } as any);
    const result = await service.findOne('test');
    expect(result).toEqual(classes[0]);
  });

  it('should find all classes', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(classes),
    } as any);
    const result = await service.findAll();
    expect(result).toEqual(classes);
  });

  it('should create a class', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() => Promise.resolve(classes[0]));
    const result = await service.create(classes[0] as any);
    expect(result).toEqual(classes[0]);
  });

  it('should update a class', async () => {
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(classes[0]),
    } as any);
    const result = await service.update('test', classes[0] as any);
    expect(result).toEqual(classes[0]);
  });

  it('should delete a class', async () => {
    jest.spyOn(model, 'findOneAndDelete').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(classes[0]),
    } as any);
    const result = await service.delete('test');
    expect(result).toEqual(classes[0]);
  });
});

describe('SubclassService', () => {
  let service: SubclassService;
  let model: Model<Class>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClassService,
        SubclassService,
        {
          provide: getModelToken('Class'),
          useValue: {
            new: jest.fn().mockReturnValue(classes[0]),
            constructor: jest.fn().mockResolvedValue(classes[0]),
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

    service = module.get<SubclassService>(SubclassService);
    model = module.get<Model<Class>>(getModelToken('Class'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find one subclass', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(classes[0]),
    } as any);
    const result = await service.findOne('Test', 'Test');
    expect(result).toEqual(classes[0].subclasses[0]);
  });

  it('should find all subclasses', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(classes[0]),
    } as any);
    const result = await service.findAll('Test');
    expect(result).toEqual(classes[0].subclasses);
  });

  it('should create a subclass', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(classes[0]),
    } as any);
    (classes[0].subclasses as any).create = jest.fn().mockResolvedValue(classes[0].subclasses[0]);
    (classes[0] as any).save = jest.fn().mockResolvedValue(classes[0]);
    const result = await service.create('Test', classes[0].subclasses[0]);
    expect(result).toEqual(classes[0].subclasses[0]);
  });

  it('should update a subclass', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(classes[0]),
    } as any);
    (classes[0].subclasses[0] as any).set = jest.fn();
    (classes[0].subclasses[0] as any).ownerDocument = jest.fn().mockReturnValue({ save: jest.fn() });
    const result = await service.update('Test', 'Test', classes[0].subclasses[0]);
    expect(result).toEqual(classes[0].subclasses[0]);
  });

  it('should delete a subclass', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(classes[0]),
    } as any);
    (classes[0].subclasses[0] as any).remove = jest.fn();
    (classes[0].subclasses[0] as any).ownerDocument = jest.fn().mockReturnValue({ save: jest.fn() });
    const result = await service.delete('Test', 'Test');
    expect(result).toEqual(classes[0].subclasses[0]);
  });
});
