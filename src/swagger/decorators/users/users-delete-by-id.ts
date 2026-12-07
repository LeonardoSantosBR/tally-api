import { applyDecorators, Delete } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

export function UsersDeleteById() {
  return applyDecorators(
    Delete(':id'),
    ApiOperation({ summary: 'Delete User by ID.' }),
  );
}
