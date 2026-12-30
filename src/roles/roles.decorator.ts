import { SetMetadata } from '@nestjs/common';

// Permite pasar uno o varios roles (ej. @Roles('ADMIN'))
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);