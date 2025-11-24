import { Indicio } from 'src/indicios/entities/indicio.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum EstadoExpediente {
  APROBADO = 'APROBADO',
  RECHAZADO = 'RECHAZADO',
  PENDIENTE = 'PENDIENTE',
}

@Entity()
export class Expediente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: EstadoExpediente,
    default: EstadoExpediente.PENDIENTE,
  })
  estado: EstadoExpediente;

  @Column({ nullable: true, default: null })
  razon_rechazo: string;

  @ManyToOne(() => Usuario, (u) => u.id, { nullable: false })
  @JoinColumn({ name: 'id_usuario' })
  id_usuario: string;

  @OneToMany(() => Indicio, (indicio) => indicio.expediente)
  indicios: Indicio[];

  @CreateDateColumn()
  fecha_creacion: Date;

  @UpdateDateColumn()
  fecha_actualizacion: Date;
}
