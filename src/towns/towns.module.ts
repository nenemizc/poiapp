import { Module } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { TownsController } from './towns.controller.js';

@Module({
  controllers: [TownsController],
  providers: [TownsService],
})
export class TownsModule {}
