import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EPController } from './controller';
import { PLSchema, FormulaSchema } from './schema';
import { FormulaService, PLService } from './service';

/**
 * EP Module
 */
@Module({
  controllers: [EPController],
  providers: [PLService, FormulaService],
  imports: [MongooseModule.forFeature([{ name: 'PL', schema: PLSchema }]), MongooseModule.forFeature([{ name: 'Formula', schema: FormulaSchema }])],
  exports: [MongooseModule],
})
export class EPModule {}
