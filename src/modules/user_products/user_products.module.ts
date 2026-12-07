import { Module } from '@nestjs/common';
import { UserProductsService } from './user_products.service.js';
import { UserProductsController } from './user_products.controller.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UserProductsRepository } from './user_products.repository.js';
const providers = [UserProductsService, UserProductsRepository, PrismaService];

@Module({
  controllers: [UserProductsController],
  providers,
  exports: providers,
})
export class UserProductsModule {}
