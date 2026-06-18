import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../users/user.entity';
import { Store } from '../stores/store.entity';
import { Rating } from '../ratings/rating.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Store)
    private storeRepo: Repository<Store>,

    @InjectRepository(Rating)
    private ratingRepo: Repository<Rating>,
  ) {}

  async dashboard() {
    return {
      totalUsers: await this.userRepo.count(),
      totalStores: await this.storeRepo.count(),
      totalRatings: await this.ratingRepo.count(),
    };
  }
}