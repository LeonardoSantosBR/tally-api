import { applyDecorators, Get } from '@nestjs/common';
import { ApiOperation, ApiParam } from '@nestjs/swagger';

export function UserProductsGetById() {
  return applyDecorators(
    Get(':id'),
    ApiOperation({ summary: 'Get user product by ID' }),
    ApiParam({ name: 'id', type: String }),
  );
}
