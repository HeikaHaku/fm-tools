import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app';
import helmet from 'helmet';

/**
 * @ignore
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet());
  app.setGlobalPrefix('api', { exclude: ['/'] });
  app.enableCors();
  app.enableVersioning({ type: VersioningType.URI });
  await app.listen(process.env.PORT || 3000);
}
bootstrap();
