import {
  Body,
  Controller,
  Param,
  Query,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { UserProductsService } from './user_products.service.js';
import { CreateUserProductDto } from './dto/create-user_product.dto.js';
import { UpdateUserProductDto } from './dto/update-user_product.dto.js';
import { UserProductsPost } from '../../swagger/decorators/user-products/user-products-post.js';
import { UserProductsGet } from '../../swagger/decorators/user-products/user-products-get.js';
import { UserProductsGetById } from '../../swagger/decorators/user-products/user-products-get-by-id.js';
import { UserProductsPatchById } from '../../swagger/decorators/user-products/user-products-patch-by-id.js';
import { UserProductsDeleteById } from '../../swagger/decorators/user-products/user-products-delete-by-id.js';

@Controller('user-products')
export class UserProductsController {
  constructor(private readonly userProductsService: UserProductsService) {}

  @UserProductsPost()
  create(
    @Req() request: Request & { user: { sub: string } },
    @Body() createUserProductDto: CreateUserProductDto,
  ) {
    return this.userProductsService.create(
      request.user.sub,
      createUserProductDto,
    );
  }

  @UserProductsGet()
  findAll(
    @Req() request: Request & { user: { sub: string } },
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const safePage = Math.max(1, Math.min(Number(page) || 1, 1000000));
    const safeLimit = Math.max(1, Math.min(Number(limit) || 10, 100));
    return this.userProductsService.findAll(
      request.user.sub,
      safePage,
      safeLimit,
    );
  }

  @UserProductsGetById()
  findOne(
    @Req() request: Request & { user: { sub: string } },
    @Param('id') id: string,
  ) {
    return this.userProductsService.findOne(id, request.user.sub);
  }

  @UserProductsPatchById()
  update(
    @Req() request: Request & { user: { sub: string } },
    @Param('id') id: string,
    @Body() updateUserProductDto: UpdateUserProductDto,
  ) {
    return this.userProductsService.update(
      id,
      request.user.sub,
      updateUserProductDto,
    );
  }

  @UserProductsDeleteById()
  remove(
    @Req() request: Request & { user: { sub: string } },
    @Param('id') id: string,
  ) {
    return this.userProductsService.remove(id, request.user.sub);
  }
}
