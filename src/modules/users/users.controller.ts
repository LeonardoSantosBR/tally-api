import { Controller, Body, Param, UploadedFile, Req } from '@nestjs/common';
import type { Request } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersPost } from '../../swagger/decorators/users/users-post.js';
import { UsersGetById } from '../../swagger/decorators/users/users-get-by-id.js';
import { UsersPatchById } from '../../swagger/decorators/users/users-patch-by-id.js';
import { UsersDeleteById } from '../../swagger/decorators/users/users-delete-by-id.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UsersPost()
  create(
    @Body() createUserDto: CreateUserDto,
    @UploadedFile() avatar?: Express.Multer.File,
  ) {
    return this.usersService.create(createUserDto, avatar);
  }

  @UsersGetById()
  findOne(
    @Param('id') id: string,
    @Req() request: Request & { user: { sub: string } },
  ) {
    return this.usersService.findOne(id, request.user.sub);
  }

  @UsersPatchById()
  update(
    @Param('id') id: string,
    @Req() request: Request & { user: { sub: string } },
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile() avatar?: Express.Multer.File,
  ) {
    return this.usersService.update(
      id,
      request.user.sub,
      updateUserDto,
      avatar,
    );
  }

  @UsersDeleteById()
  remove(
    @Param('id') id: string,
    @Req() request: Request & { user: { sub: string } },
  ) {
    return this.usersService.remove(id, request.user.sub);
  }
}
