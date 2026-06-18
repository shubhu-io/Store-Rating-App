import {
  Body,
  Controller,
  Get,
  Post,
  Query,
} from '@nestjs/common';
import { StoresService } from './stores.service';

@Controller('stores')
export class StoresController {
  constructor(
    private readonly storesService: StoresService,
  ) {}

  @Post()
  create(@Body() body: any) {
    return this.storesService.create(body);
  }

  @Get()
  findAll() {
    return this.storesService.findAll();
  }

  @Get('search')
  search(@Query('name') name: string) {
    return this.storesService.search(name);
  }
}