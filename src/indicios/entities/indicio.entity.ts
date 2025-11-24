import { Expediente } from 'src/expedientes/entities/expediente.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Indicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  color: string;

  @Column({ nullable: true })
  tamano: string;

  @Column({ nullable: true })
  peso: string;

  @Column({ nullable: true })
  ubicacion: string;

  @Column()
  id_expediente: string;

  @ManyToOne(() => Expediente, (expediente) => expediente.indicios, {
    nullable: false,
  })
  @JoinColumn({ name: 'id_expediente' })
  expediente: Expediente;
}
