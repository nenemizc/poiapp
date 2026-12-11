import { Module } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { PoisController } from './pois.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({imports:[PrismaService],
  controllers: [PoisController],
  providers: [PoisService],
})
export class PoisModule {}
