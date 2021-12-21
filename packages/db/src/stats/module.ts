import { Module } from '@nestjs/common';
import { StatsController } from './controller';

/**
 * Stats Module
 */
@Module({
  controllers: [StatsController],
  providers: [],
  imports: [],
  exports: [],
})
export class StatsModule {}
