import { Module } from '@nestjs/common';
import { StatsController } from './controller';

@Module({
  controllers: [StatsController],
  providers: [],
  imports: [],
  exports: [],
})
export class StatsModule {}
