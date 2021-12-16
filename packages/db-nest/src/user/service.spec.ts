import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { User } from './schema';
import { Model } from 'mongoose';
import { Role } from '../app';

const mockUser = {
  username: 'test',
  email: 'test@test.test',
  role: Role.Member,
  characters: [],
  currencies: {
    Bits: 0,
    Digitokens: 0,
  },
};

describe('UserService', () => {
  let service: UserService;
  let model: Model<User>;

  const usersArray = [
    {
      username: 'test',
      email: 'test@test.test',
      role: Role.Member,
      characters: [],
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    },
    {
      username: 'test2',
      email: 'test2@test.test',
      role: Role.Member,
      characters: [],
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    },
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getModelToken('User'),
          useValue: {
            new: jest.fn().mockReturnValue(mockUser),
            constructor: jest.fn().mockResolvedValue(mockUser),
            find: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    model = module.get<Model<User>>(getModelToken('User'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should return all users', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(usersArray),
    } as any);
    const audits = await service.findAll();
    expect(audits).toEqual(usersArray);
  });

  it('should create a user', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() =>
      Promise.resolve({
        username: 'test',
        email: 'test@test.test',
        role: Role.Member,
        characters: [],
        currencies: {
          Bits: 0,
          Digitokens: 0,
        },
      }),
    );
    const newAudit = await service.create({
      username: 'test',
      email: 'test@test.test',
      role: Role.Member,
      characters: [],
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    });
    expect(newAudit).toEqual(mockUser);
  });

  /*it('should update a user', async () => {
    jest.spyOn(model, 'update').mockImplementationOnce(() =>
      Promise.resolve({
        username: 'test updated',
        email: 'test@test.test',
        role: Role.Member,
        characters: [],
        currencies: {
          Bits: 0,
          Digitokens: 0,
        },
      } as any),
    );
    const updatedUser = await service.update(Object.assign({}, mockUser, { username: 'test updated' }) as any);
  });*/
});
