import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.usersService.create({
      ...data,
      password: hashedPassword,
      role: 'user',
    });
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      return {
        message: 'User not found',
      };
    }

    const match = await bcrypt.compare(
      password,
      user.password,
    );

    if (!match) {
      return {
        message: 'Invalid Password',
      };
    }

    return {
      message: 'Login Successful',
      user,
    };
  }
}