import { UserRole, Usuario } from 'src/usuarios/entities/usuario.entity';
import { Repository } from 'typeorm';

import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateExpedienteDto } from './dto/create-expediente.dto';
import { EstadoExpediente, Expediente } from './entities/expediente.entity';

interface PaginationOptions {
  page?: number;
  limit?: number;
  estado?: string;
  tecnico?: string;
}

interface PaginatedResult {
  data: Expediente[];
  total: number;
  page: number;
  limit: number;
}

@Injectable()
export class ExpedientesService {
  constructor(
    @InjectRepository(Expediente)
    private expedienteRepository: Repository<Expediente>,
  ) {}

  async create(createExpedienteDto: CreateExpedienteDto): Promise<Expediente> {
    return await this.expedienteRepository.save(createExpedienteDto);
  }

  async findAll(options: PaginationOptions = {}): Promise<PaginatedResult> {
    const page = options.page > 0 ? options.page : 1;
    const limit = options.limit > 0 ? options.limit : 10;
    const skip = (page - 1) * limit;

    const queryBuilder = this.expedienteRepository
      .createQueryBuilder('expediente')
      .leftJoinAndSelect('expediente.id_usuario', 'usuario')
      .orderBy('expediente.fecha_creacion', 'DESC')
      .take(limit)
      .skip(skip);

    if (options.estado) {
      queryBuilder.andWhere('expediente.estado = :estado', {
        estado: options.estado,
      });
    }

    if (options.tecnico) {
      queryBuilder.andWhere('usuario.name LIKE :tecnico', {
        tecnico: `%${options.tecnico}%`,
      });
    }

    const [expedientes, total] = await queryBuilder.getManyAndCount();

    return {
      data: expedientes,
      total: total,
      page: page,
      limit: limit,
    };
  }

  async findOne(id: string): Promise<Expediente> {
    return await this.expedienteRepository.findOneBy({ id });
  }

  async updateStatus(
    user: Usuario,
    expedienteId: string,
    estado: EstadoExpediente,
    razon_rechazo?: string,
  ) {
    if (user.role === UserRole.TECNICO) {
      throw new ForbiddenException(
        'No tienes permiso para actualizar el estado del expediente',
      );
    }

    const expediente = await this.expedienteRepository.findOneBy({
      id: expedienteId,
    });

    if (!expediente) {
      throw new Error('Expediente no encontrado');
    }

    expediente.estado = estado;
    if (estado === 'RECHAZADO' && razon_rechazo) {
      expediente.razon_rechazo = razon_rechazo;
    }

    return await this.expedienteRepository.save(expediente);
  }
}
