import { IsUUID } from 'class-validator';

export class CreateExpedienteDto {
  @IsUUID('4', { message: 'El ID del usuario debe ser un UUID válido' })
  id_usuario: string;
}
