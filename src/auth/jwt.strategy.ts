import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET as string,
        });
  }

  async validate(payload: { sub: string, role: string }) {
    // Esto inyecta el contenido del token en "req.user" para que el RolesGuard pueda leerlo
    return { id: payload.sub, role: payload.role }; 
  }
}