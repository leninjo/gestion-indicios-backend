import { Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateIndicioDto } from './dto/create-indicio.dto';
import { Indicio } from './entities/indicio.entity';

@Injectable()
export class IndiciosService {
  constructor(
    @InjectRepository(Indicio)
    private indicioRepository: Repository<Indicio>,
  ) {}

  async create(createIndicioDto: CreateIndicioDto): Promise<Indicio> {
    const indicio = this.indicioRepository.create({
      ...createIndicioDto,
      id_expediente: createIndicioDto.id_expediente,
    });

    return await this.indicioRepository.save(indicio);
  }

  async findByExpediente(expedienteId: string): Promise<Indicio[]> {
    return await this.indicioRepository.find({
      where: { expediente: { id: expedienteId } },
    });
  }
}
