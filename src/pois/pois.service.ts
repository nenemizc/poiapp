import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {
  constructor(private readonly a: PrismaService){}
  create(createPoisDto: CreatePoisDto) {
    return this.a.poi.create(
      {
        data:createPoisDto
      }
    );
  }

  findAll() {
    return `This action returns all pois`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pois`;
  }

  update(id: number, updatePoisDto: UpdatePoisDto) {
    return `This action updates a #${id} pois`;
  }

  remove(id: number) {
    return `This action removes a #${id} pois`;
  }
}
