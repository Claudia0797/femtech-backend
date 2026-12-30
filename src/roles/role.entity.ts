import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('roles') // Nombre de la tabla en PostgreSQL
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 20 })
  name: string;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}