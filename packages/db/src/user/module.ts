import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserController } from './controller';
import { UserFactory } from './schema';
import { UserService } from './service';

/**
 * User Module
 */
@Module({
  controllers: [UserController],
  providers: [UserService],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: 'User',
        useFactory: UserFactory,
      },
    ]),
  ],
  exports: [MongooseModule],
})
export class UserModule {}
