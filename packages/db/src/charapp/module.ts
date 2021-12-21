import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CharAppController } from './controller';
import { ClassSchema } from './schema';
import { ClassService, SubclassService } from './service';

/**
 * CharApp Module
 */
@Module({
  controllers: [CharAppController],
  providers: [ClassService, SubclassService],
  imports: [MongooseModule.forFeature([{ name: 'Class', schema: ClassSchema }])],
  exports: [MongooseModule],
})
export class CharAppModule {}
