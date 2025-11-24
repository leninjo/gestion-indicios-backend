import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { CreateIndicioDto } from './dto/create-indicio.dto';
import { Indicio } from './entities/indicio.entity';
import { IndiciosService } from './indicios.service';

@Controller('indicios')
export class IndiciosController {
  constructor(private readonly indiciosService: IndiciosService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  async create(@Body() body: CreateIndicioDto): Promise<Indicio> {
    return this.indiciosService.create(body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('findIndicioByExpediente')
  async findIndicioByExpediente(
    @Query('expedienteId') expedienteId: string,
  ): Promise<Indicio[]> {
    return this.indiciosService.findByExpediente(expedienteId);
  }
}
