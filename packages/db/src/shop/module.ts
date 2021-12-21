import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ItemController, ShopController } from './controller';
import { ShopSchema } from './schema';
import { ShopService, InventoryService } from './service';

/**
 * Shop Module
 */
@Module({
  controllers: [ShopController, ItemController],
  providers: [ShopService, InventoryService],
  imports: [MongooseModule.forFeature([{ name: 'Shop', schema: ShopSchema }])],
  exports: [MongooseModule],
})
export class ShopModule {}
