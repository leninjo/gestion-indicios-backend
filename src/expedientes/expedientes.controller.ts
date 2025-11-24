import { CurrentUser } from 'src/usuarios/current-user.decorator';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { CreateExpedienteDto } from './dto/create-expediente.dto';
import { UpdateStatusExpedienteDto } from './dto/updatestatus-expediente.dto';
import { Expediente } from './entities/expediente.entity';
import { ExpedientesService } from './expedientes.service';

@Controller('expedientes')
export class ExpedientesController {
  constructor(private readonly expedientesService: ExpedientesService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  async create(@Body() body: CreateExpedienteDto): Promise<Expediente> {
    return this.expedientesService.create(body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('findAll')
  async findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('estado') estado?: string,
    @Query('tecnico') tecnico?: string,
  ): Promise<any> {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    return this.expedientesService.findAll({
      page: pageNum,
      limit: limitNum,
      estado,
      tecnico,
    });
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('findOne/:id')
  async findOne(id: string): Promise<Expediente> {
    return this.expedientesService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('updateStatus')
  async updateStatus(
    @CurrentUser() user: Usuario,
    @Body() body: UpdateStatusExpedienteDto,
  ): Promise<Expediente> {
    const { expedienteId, estado, razon_rechazo } = body;
    return this.expedientesService.updateStatus(
      user,
      expedienteId,
      estado,
      razon_rechazo,
    );
  }
}
