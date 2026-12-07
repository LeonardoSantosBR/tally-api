import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserProductDto } from './dto/create-user_product.dto.js';
import { UpdateUserProductDto } from './dto/update-user_product.dto.js';
import { UserProductsRepository } from './user_products.repository.js';

@Injectable()
export class UserProductsService {
  constructor(
    private readonly userProductsRepository: UserProductsRepository,
  ) {}

  async create(userId: string, createUserProductDto: CreateUserProductDto) {
    await this.ensureUserExists(userId);
    return this.userProductsRepository.create({
      ...createUserProductDto,
      user_id: userId,
    });
  }

  async findAll(userId: string, page = 1, limit = 10) {
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));
    const [items, total] = await this.userProductsRepository.findAll(
      userId,
      (currentPage - 1) * pageSize,
      pageSize,
    );

    return {
      data: items,
      meta: {
        page: currentPage,
        limit: pageSize,
        total,
        total_pages: Math.ceil(total / pageSize),
      },
    };
  }

  async findOne(id: string, userId: string) {
    const product = await this.userProductsRepository.findById(id, userId);
    if (!product) throw new NotFoundException(`User product ${id} not found`);
    return product;
  }

  async update(
    id: string,
    userId: string,
    updateUserProductDto: UpdateUserProductDto,
  ) {
    await this.findOne(id, userId);
    return this.userProductsRepository.update(
      id,
      userId,
      updateUserProductDto,
    );
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.userProductsRepository.delete(id, userId);
  }

  private async ensureUserExists(userId: string) {
    const user = await this.userProductsRepository.findUserById(userId);
    if (!user) throw new NotFoundException(`User ${userId} not found`);
  }
}
