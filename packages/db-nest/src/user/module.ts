import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserController } from './controller';
import { user, UserFactory } from './schema';

@Module({
  controllers: [UserController],
  providers: [],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: user.name,
        imports: [ConfigModule],
        useFactory: UserFactory,
        inject: [ConfigService],
      },
    ]),
  ],
})
export class UserModule {}
