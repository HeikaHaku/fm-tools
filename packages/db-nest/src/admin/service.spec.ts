import { Test, TestingModule } from '@nestjs/testing';
import { AuditService } from './service';
import { getModelToken } from '@nestjs/mongoose';
import { Audit, audit } from './schema';
import { Model } from 'mongoose';

const mockAudit = {
  member: 'test',
  action: 'test',
  other: 'test',
};

describe('AuditService', () => {
  let service: AuditService;
  let model: Model<Audit>;

  const auditsArray = [
    {
      member: 'test',
      action: 'test',
      other: 'test',
    },
    {
      member: 'test 2',
      action: 'test 2',
      other: 'test 2',
    },
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuditService,
        {
          provide: getModelToken(audit.name),
          useValue: {
            new: jest.fn().mockReturnValue(mockAudit),
            constructor: jest.fn().mockResolvedValue(mockAudit),
            find: jest.fn(),
            create: jest.fn(),
            exec: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuditService>(AuditService);
    model = module.get<Model<Audit>>(getModelToken(audit.name));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(model).toBeDefined();
  });

  it('should return all audits', async () => {
    jest.spyOn(model, 'find').mockReturnValue({
      exec: jest.fn().mockResolvedValueOnce(auditsArray),
    } as any);
    const audits = await service.findAll();
    expect(audits).toEqual(auditsArray);
  });

  it('should create an audit', async () => {
    jest.spyOn(model, 'create').mockImplementationOnce(() =>
      Promise.resolve({
        member: 'test',
        action: 'test',
        other: 'test',
      }),
    );
    const newAudit = await service.create({
      member: 'test',
      action: 'test',
      other: 'test',
    });
    expect(newAudit).toEqual(mockAudit);
  });
});
