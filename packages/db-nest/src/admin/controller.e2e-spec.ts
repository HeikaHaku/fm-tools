import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AdminModule } from './module';
import { AuditService } from './service';
import { INestApplication } from '@nestjs/common';
import { Role } from '../app';

const mockUser = {
  _id: 'a id',
  name: 'test',
  email: 'test@test.test',
  role: Role.Member,
  characters: [],
  currencies: {
    Bits: 0,
    Digitokens: 0,
  },
  generateAccountToken: () => ({}),
};

const mockAudit = {
  member: 'test',
  action: 'test',
  other: 'test',
};

describe('Admin', () => {
  let app: INestApplication;
  const service = {
    fetchUser: () => mockUser,
    updateMember: () => {
      const { name, email, role } = mockUser;
      return { name, email, role };
    },
    fetchAudits: () => [mockAudit],
  };

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AdminModule],
    })
      .overrideProvider(AuditService)
      .useValue(service)
      .compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => await app.close());

  it('/GET get/user/1', () =>
    request(app.getHttpServer()).get('/get/user/1').expect(200).expect({
      message: 'User found.',
      user: service.fetchUser(),
    }));

  it('/POST update/user/1', () =>
    request(app.getHttpServer()).post('update/user/1').send(mockUser).expect(200).expect({
      message: 'User updated.',
      obj: service.updateMember(),
    }));

  it('/GET fetch/audits', () =>
    request(app.getHttpServer()).get('fetch/audits').expect(200).expect({
      message: 'Audits fetched.',
      audits: service.fetchAudits(),
    }));
});
