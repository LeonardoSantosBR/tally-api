import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UsersRepository } from './users.repository.js';
import { S3StorageService } from '../../services/aws/s3/s3.storage.service.js';
import { HashService } from '../../services/hash.service.js';
const providers = [
  UsersService,
  UsersRepository,
  PrismaService,
  S3StorageService,
  HashService,
];

@Module({
  controllers: [UsersController],
  providers,
  exports: providers,
})
export class UsersModule {}
