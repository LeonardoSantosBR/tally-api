import { applyDecorators, Get } from '@nestjs/common';
import { ApiOperation, ApiQuery } from '@nestjs/swagger';

export function UserProductsGet() {
  return applyDecorators(
    Get(),
    ApiOperation({ summary: 'List user products' }),
    ApiQuery({ name: 'page', required: false, type: Number, example: 1 }),
    ApiQuery({ name: 'limit', required: false, type: Number, example: 10 }),
  );
}
