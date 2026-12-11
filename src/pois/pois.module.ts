import { Module } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { PoisController } from './pois.controller.js';

@Module({
  controllers: [PoisController],
  providers: [PoisService],
})
export class PoisModule {}
