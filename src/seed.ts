import { INestApplication } from '@nestjs/common';

import { UsuariosService } from './usuarios/usuarios.service';

export async function runSeed(app: INestApplication) {
  try {
    const usersService = app.get(UsuariosService);

    await usersService.createDefaultUsers();
  } catch (err) {
    console.error('Error al ejecutar seed: ', err);
  }
}
