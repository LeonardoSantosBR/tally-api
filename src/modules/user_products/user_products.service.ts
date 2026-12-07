import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserProductDto } from './dto/create-user_product.dto.js';
import { UpdateUserProductDto } from './dto/update-user_product.dto.js';
import { UserProductsRepository } from './user_products.repository.js';

@Injectable()
export class UserProductsService {
  constructor(private readonly userProductsRepository: UserProductsRepository) {}

  async create(createUserProductDto: CreateUserProductDto) {
    await this.ensureUserExists(createUserProductDto.user_id);
    return this.userProductsRepository.create(createUserProductDto);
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

  async findOne(id: string) {
    const product = await this.userProductsRepository.findById(id);
    if (!product) throw new NotFoundException(`User product ${id} not found`);
    return product;
  }

  async update(id: string, updateUserProductDto: UpdateUserProductDto) {
    await this.findOne(id);
    if (updateUserProductDto.user_id) {
      await this.ensureUserExists(updateUserProductDto.user_id);
    }
    return this.userProductsRepository.update(id, updateUserProductDto);
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.userProductsRepository.delete(id);
  }

  private async ensureUserExists(userId: string) {
    const user = await this.userProductsRepository.findUserById(userId);
    if (!user) throw new NotFoundException(`User ${userId} not found`);
  }
}
