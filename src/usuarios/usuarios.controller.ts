import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { CurrentUser } from './current-user.decorator';
import { Usuario } from './entities/usuario.entity';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('findUsersByRole')
  async findOne(@CurrentUser() user: Usuario): Promise<Usuario[]> {
    return this.usuariosService.findUsersByRole(user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('findByNameOrUsername')
  async findByNameOrUsername(
    @Query('search') search: string,
  ): Promise<Usuario[]> {
    return this.usuariosService.findByNameOrUsername(search);
  }
}
