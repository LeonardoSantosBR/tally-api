import { applyDecorators, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

export function SalesGet() {
  return applyDecorators(
    Get(),
    ApiOperation({ summary: 'List sales' }),
  );
}
