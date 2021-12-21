import { Module } from '@nestjs/common';
import UserModule from '../user';
import { CharacterController } from './controller';
import { CharacterService, ItemService, PartnerService } from './service';

/**
 * Character Module
 */
@Module({
  controllers: [CharacterController],
  providers: [CharacterService, PartnerService, ItemService],
  imports: [UserModule],
})
export class CharacterModule {}
