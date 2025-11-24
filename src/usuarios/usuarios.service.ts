import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { UserRole, Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly userRepository: Repository<Usuario>,
  ) {}

  async findByUsername(username: string): Promise<Usuario | undefined> {
    return this.userRepository.findOne({
      where: { username },
      select: ['id', 'username', 'name', 'password', 'role'],
    });
  }

  async createDefaultUsers() {
    const defaultUsers = [
      {
        username: 'tecnico1',
        password: '123456',
        name: 'Juanita Perez',
        role: UserRole.TECNICO,
      },
      {
        username: 'tecnico2',
        password: '123456',
        name: 'Pedro Gomez',
        role: UserRole.TECNICO,
      },
      {
        username: 'tecnico3',
        password: '123456',
        name: 'Luis Martinez',
        role: UserRole.TECNICO,
      },
      {
        username: 'coordinador1',
        password: '123456',
        name: 'Jorge Rodriguez',
        role: UserRole.COORDINADOR,
      },
      {
        username: 'coordinador2',
        password: '123456',
        name: 'Ana Lopez',
        role: UserRole.COORDINADOR,
      },
    ];

    for (const { username, password, name, role } of defaultUsers) {
      const existingUser = await this.findByUsername(username);
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(password, 10);

        await this.userRepository.save({
          username,
          password: hashedPassword,
          name,
          role,
        });

        console.log(`Usuario ${username} creado`);
      }
    }
  }

  async findUsersByRole(user: Usuario): Promise<Usuario[]> {
    const role = user.role;

    if (role === UserRole.TECNICO) {
      return this.userRepository.find({
        where: { role: UserRole.TECNICO },
      });
    } else {
      return this.userRepository.find();
    }
  }

  async findByNameOrUsername(query: string): Promise<Usuario[]> {
    const searchString = `%${query}%`;
    const requiredRole = UserRole.TECNICO;

    return await this.userRepository
      .createQueryBuilder('usuario')
      .where('usuario.role = :rol', { rol: requiredRole })
      .andWhere(
        '(usuario.name ILIKE :query OR usuario.username ILIKE :query)',
        { query: searchString },
      )
      .limit(5)
      .getMany();
  }
}
