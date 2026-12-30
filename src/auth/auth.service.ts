import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { Role } from '../roles/role.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
    @InjectRepository(Role) private rolesRepository: Repository<Role>,
    private jwtService: JwtService,
  ) {}

  async register(email: string, pass: string): Promise<{ message: string, userId: string }> {
    // 1. Verificar si el correo ya existe
    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Este correo electrónico ya está registrado.');
    }

    // 2. Buscar el rol 'USER' o crearlo si la base de datos está vacía
    let userRole = await this.rolesRepository.findOne({ where: { name: 'USER' } });
    if (!userRole) {
      userRole = this.rolesRepository.create({ name: 'USER' });
      await this.rolesRepository.save(userRole);
    }

    // 3. Aplicar hashing a la contraseña (bcrypt)
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(pass, saltRounds);

    // 4. Crear el usuario seudonimizado (el UUID se genera solo)
    const newUser = this.usersRepository.create({
      email,
      password_hash,
      role: userRole,
    });

    await this.usersRepository.save(newUser);

    return { 
      message: 'Cuenta creada con éxito', 
      userId: newUser.id 
    };
  }

  async login(email: string, pass: string): Promise<{ access_token: string }> {
    // 1. Buscar usuario incluyendo su rol
    const user = await this.usersRepository.findOne({ 
      where: { email },
      relations: ['role'] 
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // 2. Comprobar que la contraseña coincide con el hash
    const isPasswordMatching = await bcrypt.compare(pass, user.password_hash);
    if (!isPasswordMatching) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // 3. Crear el "Payload" minimizado para proteger la privacidad
    const payload = { sub: user.id, role: user.role.name };
    
    // 4. Firmar y devolver el token
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}