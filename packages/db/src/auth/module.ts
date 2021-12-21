import { Module } from '@nestjs/common';
import { AuthService } from './service';
import { UserModule } from '../user/module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { JwtStrategy } from './jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './controller';
import { AdminModule } from '../admin/module';
import { MongooseModule } from '@nestjs/mongoose';
import { MailSchema } from './schema';

/**
 * Auth Module
 */
@Module({
  imports: [
    UserModule,
    AdminModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        secretOrPrivateKey: config.get('secret'),
        signOptions: {
          expiresIn: '7d',
        },
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([{ name: 'Mail', schema: MailSchema }]),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
