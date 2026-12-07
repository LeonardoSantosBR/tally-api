import { applyDecorators, Post } from '@nestjs/common';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { CreateSaleDto } from '../../../modules/sales/dto/create-sale.dto.js';

export function SalesPost() {
  return applyDecorators(
    Post(),
    ApiOperation({ summary: 'Create sale' }),
    ApiBody({ type: CreateSaleDto }),
  );
}
