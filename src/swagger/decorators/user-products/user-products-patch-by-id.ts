import { applyDecorators, Patch } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UpdateUserProductDto } from '../../../modules/user_products/dto/update-user_product.dto.js';

export function UserProductsPatchById() {
  return applyDecorators(
    Patch(':id'),
    ApiOperation({ summary: 'Update user product by ID' }),
    ApiParam({ name: 'id', type: String }),
    ApiBody({ type: UpdateUserProductDto }),
  );
}
