import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateIndicioDto {
  @IsOptional()
  @IsString({ message: 'El color debe ser un texto' })
  color?: string;

  @IsOptional()
  @IsString({ message: 'El tamaño debe ser un texto' })
  tamano?: string;

  @IsOptional()
  @IsString({ message: 'El paso debe ser un texto' })
  peso?: string;

  @IsOptional()
  @IsString({ message: 'La ubicación debe ser un texto' })
  ubicacion?: string;

  @IsNotEmpty()
  @IsUUID('4', { message: 'El ID del expediente debe ser un UUID válido' })
  id_expediente: string;
}
