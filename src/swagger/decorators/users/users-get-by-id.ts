import { applyDecorators, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

export function UsersGetById() {
  return applyDecorators(
    Get(':id'),
    ApiOperation({ summary: 'Get User by ID.' }),
  );
}
