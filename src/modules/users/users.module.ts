import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UsersRepository } from './users.repository.js';
import { S3StorageService } from '../../aws/services/s3.storage.service.js';

const providers = [
  UsersService,
  UsersRepository,
  PrismaService,
  S3StorageService,
];

@Module({
  controllers: [UsersController],
  providers,
  exports: providers,
})
export class UsersModule {}
