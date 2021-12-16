import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserController } from './controller';
import { UserFactory } from './schema';

@Module({
  controllers: [UserController],
  providers: [],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: 'User',
        useFactory: UserFactory,
      },
    ]),
  ],
})
export class UserModule {}
