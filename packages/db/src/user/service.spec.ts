import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { User } from './schema';
import { Model } from 'mongoose';
import { Role } from '../app';

const mockUser = {
  name: 'test',
  email: 'test@test.test',
  role: 'Member',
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
      name: 'test',
      email: 'test@test.test',
      role: 'Member',
      characters: [],
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    },
    {
      name: 'test2',
      email: 'test2@test.test',
      role: 'Member',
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
            findByIdAndUpdate: jest.fn(),
            findByIdAndDelete: jest.fn(),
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
    const users = await service.findAll();
    expect(users).toEqual(usersArray);
  });

  it('should create a user', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() =>
      Promise.resolve({
        name: 'test',
        email: 'test@test.test',
        role: 'Member',
        characters: [],
        currencies: {
          Bits: 0,
          Digitokens: 0,
        },
      }),
    );
    const newUser = await service.create({
      name: 'test',
      email: 'test@test.test',
      role: 'Member',
      characters: [] as any,
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    });
    expect(newUser).toEqual(mockUser);
  });

  it('should update a user', async () => {
    const mockUpdated = {
      name: 'test updated',
      email: 'test@test.test',
      role: 'Member',
      characters: [],
      currencies: {
        Bits: 0,
        Digitokens: 0,
      },
    };
    jest.spyOn(model, 'findByIdAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUpdated),
    } as any);
    const updatedUser = await service.update(Object.assign({}, mockUser, { username: 'test updated' }) as any);
    expect(updatedUser).toEqual(mockUpdated);
  });

  it('should delete a user', async () => {
    jest.spyOn(model, 'findByIdAndDelete').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(mockUser),
    } as any);
    const deletedUser = await service.delete('test');
    expect(deletedUser).toEqual(mockUser);
  });
});
