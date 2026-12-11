import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {
  constructor(private readonly a: PrismaService) { }
  create(createTownDto: CreateTownDto) {
    return this.a.town.create(
      {
        data: createTownDto
      }
    )
  }

  findAll() {
    return this.a.town.findMany()
  }

  findOne(id: number) {
    return this.a.town.findFirstOrThrow(
      {
        include: {
          pois:
          {
            include: {
              type: true
            }
          }
        }
      }
    );;
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return this.a.town.update(
      {
        where: {
          id
        },
        data: updateTownDto
      }
    );
  }

  remove(id: number) {
    return this.a.town.delete(
      {
        where:{id}
      }
    );
  }
}
