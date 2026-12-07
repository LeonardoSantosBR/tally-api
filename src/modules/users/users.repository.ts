import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  avatar_path: true,
  business_description: true,
  created_at: true,
  updated_at: true,
};

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateUserDto & { id?: string; avatar_path?: string }) {
    return this.prisma.$transaction((transaction) =>
      transaction.users.create({
        data,
        select: publicUserSelect,
      }),
    );
  }

  findAll() {
    return this.prisma.users.findMany({ orderBy: { created_at: 'desc' } });
  }

  findById(id: string) {
    return this.prisma.users.findUnique({
      where: { id },
      select: publicUserSelect,
    });
  }

  findByEmail(email: string) {
    return this.prisma.users.findUnique({ where: { email } });
  }

  update(id: string, data: UpdateUserDto & { avatar_path?: string }) {
    return this.prisma.users.update({ where: { id }, data });
  }

  delete(id: string) {
    return this.prisma.users.delete({ where: { id } });
  }
}
