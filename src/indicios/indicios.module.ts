import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Indicio } from './entities/indicio.entity';
import { IndiciosController } from './indicios.controller';
import { IndiciosService } from './indicios.service';

@Module({
  imports: [TypeOrmModule.forFeature([Indicio])],
  controllers: [IndiciosController],
  providers: [IndiciosService],
  exports: [IndiciosService],
})
export class IndiciosModule {}
