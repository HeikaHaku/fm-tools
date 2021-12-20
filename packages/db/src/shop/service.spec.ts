import { Test, TestingModule } from '@nestjs/testing';
import { ShopService, InventoryService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { Shop, Inventory, Item } from './schema';
import { Model } from 'mongoose';

const shops = [
  {
    _id: 'test',
    name: 'Test',
    inventory: [
      {
        category: 'Test',
        items: [
          {
            name: 'Test',
            description: 'Test',
            price: 1,
            limit: 1,
            image: 'Test',
            restriction: 'Test',
            veteran: true,
            hidden: true,
          },
        ],
      },
    ],
    visibility: 'Test',
    currency: 'Test',
    image: 'Test',
    hidden: true,
  },
  {
    _id: 'test2',
    name: 'Test2',
    inventory: [
      {
        category: 'Test2',
        items: [
          {
            name: 'Test2',
            description: 'Test2',
            price: 2,
            limit: 2,
            image: 'Test2',
            restriction: 'Test2',
            veteran: true,
            hidden: true,
          },
        ],
      },
    ],
    visibility: 'Test2',
    currency: 'Test2',
    image: 'Test2',
    hidden: true,
  },
];

describe('ShopService', () => {
  let service: ShopService;
  let model: Model<Shop>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ShopService,
        {
          provide: getModelToken('Shop'),
          useValue: {
            new: jest.fn().mockReturnValue(shops[0]),
            constructor: jest.fn().mockResolvedValue(shops[0]),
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

    service = module.get<ShopService>(ShopService);
    model = module.get<Model<Shop>>(getModelToken('Shop'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find all shops', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops),
    } as any);
    const result = await service.findAll();
    expect(result).toEqual(shops);
  });

  it('should find one shop', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.findOne('test');
    expect(result).toEqual(shops[0]);
  });

  it('should create a shop', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() => Promise.resolve(shops[0]));
    const result = await service.create(shops[0] as any);
    expect(result).toEqual(shops[0]);
  });

  it('should update a shop', async () => {
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.update('test', shops[0] as any);
    expect(result).toEqual(shops[0]);
  });

  it('should delete a shop', async () => {
    jest.spyOn(model, 'findOneAndDelete').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.delete('test');
    expect(result).toEqual(shops[0]);
  });

  it('should upload a shop', async () => {
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.upload(shops[0] as any);
    expect(result).toEqual(shops[0]);
  });
});

describe('InventoryService', () => {
  let service: InventoryService;
  let model: Model<Shop>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ShopService,
        InventoryService,
        {
          provide: getModelToken('Shop'),
          useValue: {
            new: jest.fn().mockReturnValue(shops[0]),
            constructor: jest.fn().mockResolvedValue(shops[0]),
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

    service = module.get<InventoryService>(InventoryService);
    model = module.get<Model<Shop>>(getModelToken('Shop'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should find all items', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.findAll('test');
    expect(result).toEqual(shops[0].inventory);
  });

  it('should find one category', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.findCategory('test', 'Test');
    expect(result).toEqual(shops[0].inventory[0]);
  });

  it('should update a category', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    (shops[0].inventory[0] as any).set = jest.fn();
    (shops[0].inventory[0] as any).ownerDocument = jest.fn().mockReturnValue({
      save: jest.fn().mockResolvedValue(shops[0]),
    });
    const result = await service.updateCategory('test', 'Test', shops[0].inventory[0] as any);
    expect(result).toEqual(shops[0].inventory[0]);
  });

  it('should delete a category', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    (shops[0].inventory[0] as any).remove = jest.fn();
    (shops[0].inventory[0] as any).ownerDocument = jest.fn().mockReturnValue({
      save: jest.fn().mockResolvedValue(shops[0]),
    });
    const result = await service.deleteCategory('test', 'Test');
    expect(result).toEqual(shops[0].inventory[0]);
  });

  it('should find one item', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    const result = await service.findItem('test', 'Test', 'Test');
    expect(result).toEqual(shops[0].inventory[0].items[0]);
  });

  it('should create an item', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    jest.spyOn(model, 'findOneAndUpdate').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    (shops[0].inventory as any).create = jest.fn().mockImplementationOnce(() => Promise.resolve(shops[0].inventory[0]));
    (shops[0].inventory[0] as any).ownerDocument = jest.fn().mockReturnValue({
      save: jest.fn().mockResolvedValue(shops[0]),
    });
    (shops[0].inventory[0].items as any).create = jest.fn().mockImplementationOnce(() => Promise.resolve(shops[0].inventory[0].items[0]));
    const result = await service.createItem('test', 'test', shops[0].inventory[0].items[0]);
    expect(result).toEqual(shops[0].inventory[0].items[0]);
  });

  it('should update an item', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    (shops[0].inventory[0].items[0] as any).set = jest.fn();
    (shops[0].inventory[0].items[0] as any).ownerDocument = jest.fn().mockReturnValue({
      save: jest.fn().mockResolvedValue(shops[0]),
    });
    const result = await service.updateItem('test', 'Test', 'Test', shops[0].inventory[0].items[0]);
    expect(result).toEqual(shops[0].inventory[0].items[0]);
  });

  it('should delete an item', async () => {
    jest.spyOn(model, 'findOne').mockReturnValue({
      exec: jest.fn().mockResolvedValue(shops[0]),
    } as any);
    (shops[0].inventory[0].items[0] as any).remove = jest.fn();
    (shops[0].inventory[0].items[0] as any).ownerDocument = jest.fn().mockReturnValue({
      save: jest.fn().mockResolvedValue(shops[0]),
    });
    const result = await service.deleteItem('test', 'Test', 'Test');
    expect(result).toEqual(shops[0].inventory[0].items[0]);
  });
});
