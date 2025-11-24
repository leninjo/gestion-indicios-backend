import * as bcrypt from 'bcryptjs';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { UsuariosService } from 'src/usuarios/usuarios.service';

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

dayjs.extend(utc);
dayjs.extend(timezone);

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: Usuario) {
    const payload = { username: user.username, sub: user.id, role: user.role };

    const now = dayjs().tz('America/Guatemala');
    const midnight = now.endOf('day');
    const expiresInSeconds = midnight.unix() - now.unix();

    return {
      access_token: this.jwtService.sign(payload, {
        expiresIn: expiresInSeconds,
      }),
      role: user.role,
      name: user.name,
      username: user.username,
    };
  }
}
