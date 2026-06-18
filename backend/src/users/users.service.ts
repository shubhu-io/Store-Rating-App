import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  create(user: Partial<User>) {
    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find();
  }

  findById(id: number) {
    return this.userRepo.findOne({
      where: { id },
    });
  }

  findByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email },
    });
  }

  async updatePassword(
    id: number,
    password: string,
  ) {
    await this.userRepo.update(id, {
      password,
    });

    return {
      message:
        'Password Updated Successfully',
    };
  }

  async deleteUser(id: number) {
    await this.userRepo.delete(id);

    return {
      message:
        'User Deleted Successfully',
    };
  }
}