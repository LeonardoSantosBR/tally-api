import { applyDecorators, Delete } from '@nestjs/common';
import { ApiOperation, ApiParam } from '@nestjs/swagger';

export function UserProductsDeleteById() {
  return applyDecorators(
    Delete(':id'),
    ApiOperation({ summary: 'Delete user product by ID' }),
    ApiParam({ name: 'id', type: String }),
  );
}
