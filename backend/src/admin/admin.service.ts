import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminService {
  dashboard() {
    return {
      test: 'NEW SERVICE IS RUNNING',
    };
  }
}