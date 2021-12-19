import { Test, TestingModule } from '@nestjs/testing';
import { CharacterService, PartnerService, ItemService } from './service';
import { UserService } from '../user/service';
import { getModelToken } from '@nestjs/mongoose';
import { User } from '../user/schema';
import { Model } from 'mongoose';
import { Role } from '../app';

const ownerDocument = jest.fn().mockImplementation(() => mockUser);

const mockPartner = {
  _id: 'test',
  name: {
    first: 'test',
  },
  type: 'Digimon',
  classes: [
    {
      class: 'Digimon',
    },
  ],

  ownerDocument: jest.fn(),
};

mockPartner.ownerDocument = ownerDocument.bind(mockPartner);

const partnersArray: any = [
  mockPartner,
  {
    _id: 'test2',
    name: {
      first: 'test2',
    },
    type: 'Digimon',
    classes: [
      {
        class: 'Digimon',
      },
    ],

    ownerDocument: jest.fn(),
  },
];

partnersArray.id = jest
  .fn()
  .mockImplementation((id: string) => partnersArray.find((c: { _id: string }) => c._id === id))
  .bind(partnersArray);

const mockCharacter = {
  _id: 'test',
  name: {
    first: 'Test',
  },
  type: 'Human',
  partners: partnersArray,
  classes: [{ class: 'Test' }],
  inventory: [],
  ep: 0,
  veteran: false,
  coupons: [],
  credits: [],

  ownerDocument: jest.fn(),
};

mockCharacter.ownerDocument = ownerDocument.bind(mockCharacter);

const charactersArray: any = [
  mockCharacter,
  {
    _id: 'test2',
    name: {
      first: 'Test 2',
    },
    type: 'Human',
    partners: partnersArray,
    classes: [{ class: 'Test 2' }],
    inventory: [],
    ep: 0,
    veteran: false,
    coupons: [],
    credits: [],
  },
];

charactersArray.id = jest
  .fn()
  .mockImplementation((id: string) => charactersArray.find((c: { _id: string }) => c._id === id))
  .bind(charactersArray);

const mockUser = {
  name: 'test',
  email: 'test@test.test',
  role: 'Member',
  characters: charactersArray,
  currencies: {
    Bits: 0,
    Digitokens: 0,
  },
  save: jest.fn(),
};

mockUser.save = jest.fn().mockImplementation(() => mockUser);

describe('CharacterService', () => {
  let service: CharacterService;
  let model: Model<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        CharacterService,
        {
          provide: getModelToken('User'),
          useValue: {
            new: jest.fn().mockReturnValue(mockUser),
            constructor: jest.fn().mockResolvedValue(mockUser),
            find: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<CharacterService>(CharacterService);
    model = module.get<Model<User>>(getModelToken('User'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find a single character', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValue(mockUser),
    } as any);
    const result = await service.findOne('test', 'test');
    expect(result).toBeDefined();
    expect(result).toEqual(mockCharacter);
  });

  it('should find all characters', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUser),
    } as any);
    const result = await service.findAll('test');
    expect(result).toEqual(charactersArray);
  });

  it('should create a character', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUser),
    } as any);
    const result = await service.create('test', mockCharacter as any);
    expect(result).toBeDefined();
    expect(result).toEqual(mockUser);
  });
});

describe('PartnerService', () => {
  let service: PartnerService;
  let model: Model<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        CharacterService,
        PartnerService,
        {
          provide: getModelToken('User'),
          useValue: {
            new: jest.fn().mockReturnValue(mockUser),
            constructor: jest.fn().mockResolvedValue(mockUser),
            find: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PartnerService>(PartnerService);
    model = module.get<Model<User>>(getModelToken('User'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find a single character', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValue(mockUser),
    } as any);
    const result = await service.findOne('test', 'test', 'test');
    expect(result).toEqual(mockPartner);
  });

  it('should find all characters', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUser),
    } as any);
    const result = await service.findAll('test', 'test');
    expect(result).toEqual(partnersArray);
  });

  it('should create a partner', async () => {
    jest.spyOn(model, 'findById').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUser),
    } as any);
    const result = await service.create('test', 'test', mockPartner as any);
    //console.log(result);
    expect(result).toBeDefined();
    expect(result).toEqual(mockUser);
  });
});
