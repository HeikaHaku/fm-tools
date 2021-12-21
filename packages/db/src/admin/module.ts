import { Module, Global } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminController } from './controller';
import { AuditService } from './service';
import { AuditSchema } from './schema';

/**
 * Admin Module
 */
@Global()
@Module({
  imports: [MongooseModule.forFeature([{ name: 'Audit', schema: AuditSchema }])],
  controllers: [AdminController],
  providers: [
    AuditService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
  exports: [AuditService],
})
export class AdminModule {}
