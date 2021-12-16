import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './controller';

describe('AppController', () => {
  let app: TestingModule;

  beforeAll(async () => {
    app = await Test.createTestingModule({
      controllers: [AppController],
      providers: [],
    }).compile();
  });

  describe('getApi', () => {
    it('should return "Page Not Found."', () => {
      const appController = app.get<AppController>(AppController);
      expect(appController.getApi()).toBe('Page Not Found.');
    });
  });
});
