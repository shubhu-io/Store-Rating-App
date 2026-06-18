import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingRepo: Repository<Rating>,
  ) {}

  create(data: Partial<Rating>) {
    if (data.rating! < 1 || data.rating! > 5) {
      throw new Error(
        'Rating must be between 1 and 5',
      );
    }

    return this.ratingRepo.save(data);
  }

  findAll() {
    return this.ratingRepo.find();
  }

  async update(
    id: number,
    rating: number,
  ) {
    await this.ratingRepo.update(id, {
      rating,
    });

    return this.ratingRepo.findOne({
      where: { id },
    });
  }

  async getAverage(storeId: number) {
    const ratings =
      await this.ratingRepo.find({
        where: { storeId },
      });

    const avg =
      ratings.length > 0
        ? ratings.reduce(
            (sum, r) => sum + r.rating,
            0,
          ) / ratings.length
        : 0;

    return {
      storeId,
      averageRating: avg,
    };
  }
}