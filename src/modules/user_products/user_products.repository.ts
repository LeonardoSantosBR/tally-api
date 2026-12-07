import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateUserProductDto } from './dto/create-user_product.dto.js';
import { UpdateUserProductDto } from './dto/update-user_product.dto.js';

const userProductSelect = {
  id: true,
  user_id: true,
  name: true,
  price: true,
  quantity: true,
  created_at: true,
  updated_at: true,
};

@Injectable()
export class UserProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateUserProductDto & { user_id: string }) {
    return this.prisma.user_Products.create({
      data,
      select: userProductSelect,
    });
  }

  findAll(userId: string, skip: number, take: number) {
    return this.prisma.$transaction([
      this.prisma.user_Products.findMany({
        where: { user_id: userId },
        select: userProductSelect,
        orderBy: { created_at: 'desc' },
        skip,
        take,
      }),
      this.prisma.user_Products.count({ where: { user_id: userId } }),
    ]);
  }

  findById(id: string, userId: string) {
    return this.prisma.user_Products.findUnique({
      where: { id, user_id: userId },
      select: userProductSelect,
    });
  }

  findUserById(id: string) {
    return this.prisma.users.findUnique({ where: { id }, select: { id: true } });
  }

  update(id: string, userId: string, data: UpdateUserProductDto) {
    return this.prisma.user_Products.update({
      where: { id, user_id: userId },
      data,
      select: userProductSelect,
    });
  }

  delete(id: string, userId: string) {
    return this.prisma.user_Products.delete({
      where: { id, user_id: userId },
      select: userProductSelect,
    });
  }
}
