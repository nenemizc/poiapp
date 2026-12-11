import { Module } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { PoitypesController } from './poitypes.controller.js';

@Module({
  controllers: [PoitypesController],
  providers: [PoitypesService],
})
export class PoitypesModule {}
