import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Store } from './store.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storeRepo: Repository<Store>,
  ) {}

  create(data: Partial<Store>) {
    return this.storeRepo.save(data);
  }

  findAll() {
    return this.storeRepo.find();
  }

  search(name: string) {
    return this.storeRepo.find({
      where: {
        name: Like(`%${name}%`),
      },
    });
  }
}