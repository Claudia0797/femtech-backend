import { Controller, Get, Delete, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';
import { Roles } from '../roles/roles.decorator';
import { RolesGuard } from '../roles/roles.guard';

@Controller('users') // Ruta base para todo lo relacionado con usuarios
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 1. Ruta exclusiva de Administración
  @Get('admin/count') // Ahora se accede en: /users/admin/count
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  async getUserCount() {
    const count = await this.usersService.countAllUsers();
    return { metric: 'Cuentas totales registradas', total: count };
  }

  // 2. NUEVO: Ruta de Borrado Definitivo (Para cualquier usuaria autenticada)
  @Delete('me')
  @UseGuards(AuthGuard('jwt')) // Solo requiere un token válido, sin importar el rol
  async deleteMyAccount(@Req() req: any) {
    // Extraemos la ID directamente del token JWT desencriptado por Passport
    return this.usersService.deleteAccount(req.user.id);
  }
}