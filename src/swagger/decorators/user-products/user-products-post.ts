import { applyDecorators, Post } from '@nestjs/common';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { CreateUserProductDto } from '../../../modules/user_products/dto/create-user_product.dto.js';

export function UserProductsPost() {
  return applyDecorators(
    Post(),
    ApiOperation({ summary: 'Create user product' }),
    ApiBody({ type: CreateUserProductDto }),
  );
}
