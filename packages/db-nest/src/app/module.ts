import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { AppController } from './controller';
import Config from '../config/configuration';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from '../auth/roles.guard';

const Modules: any[] = [import('../user'), import('../admin'), import('../auth')];

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [Config] }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        uri: config.get('database.uri'),
        user: config.get('database.user'),
        pass: config.get('database.pass'),
        dbName: config.get('database.name'),
      }),
      inject: [ConfigService],
    }),
    ...Modules,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [Config] }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (_config: ConfigService) => {
        const mongod = await MongoMemoryServer.create();
        const uri = await mongod.getUri();
        //setTimeout(() => mongod.stop(), 1000);
        return {
          uri,
        };
      },
      inject: [ConfigService],
    }),
    ...Modules,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class TestingAppModule {}
