import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post()
  create(@Body() body: any) {
    return this.usersService.create(body);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: number,
  ) {
    return this.usersService.findById(
      Number(id),
    );
  }

  @Put(':id/password')
  updatePassword(
    @Param('id') id: number,
    @Body() body: any,
  ) {
    return this.usersService.updatePassword(
      Number(id),
      body.password,
    );
  }

  @Delete(':id')
  deleteUser(
    @Param('id') id: number,
  ) {
    return this.usersService.deleteUser(
      Number(id),
    );
  }
}