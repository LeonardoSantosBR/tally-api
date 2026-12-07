import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UsersRepository } from './users.repository.js';

const providers = [UsersService, UsersRepository, PrismaService];

@Module({
  controllers: [UsersController],
  providers,
  exports: providers,
})
export class UsersModule {}
