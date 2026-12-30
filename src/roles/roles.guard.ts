import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    
    // Si la ruta no tiene el decorador @Roles, permite el acceso libre
    if (!requiredRoles) {
      return true; 
    }
    
    // Extrae el usuario de la petición (inyectado previamente por la validación del JWT)
    const { user } = context.switchToHttp().getRequest();
    
    // Comprueba si el rol del token coincide con el rol exigido
    return requiredRoles.includes(user.role);
  }
}