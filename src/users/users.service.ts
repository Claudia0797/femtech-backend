import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async countAllUsers(): Promise<number> {
    return this.usersRepository.count();
  }

  // NUEVO: Método para el borrado definitivo
  async deleteAccount(userId: string): Promise<{ message: string }> {
    const result = await this.usersRepository.delete(userId);
    if (result.affected === 0) {
      throw new NotFoundException('Cuenta no encontrada');
    }
    return { message: 'Cuenta y datos eliminados de forma irreversible' };
  }
}