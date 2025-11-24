import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

import { EstadoExpediente } from '../entities/expediente.entity';

export class UpdateStatusExpedienteDto {
  @IsNotEmpty()
  @IsUUID('4', { message: 'El ID del expediente debe ser un UUID válido' })
  expedienteId: string;

  @IsNotEmpty()
  estado: EstadoExpediente;

  @IsString()
  razon_rechazo?: string;
}
