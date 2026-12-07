import { applyDecorators, Post } from '@nestjs/common';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { RefreshTokenDto } from '../../../modules/auth/dto/refresh-token.dto.js';

export function AuthRefresh() {
  return applyDecorators(
    Post('refresh'),
    ApiOperation({ summary: 'Refresh access token' }),
    ApiBody({ type: RefreshTokenDto }),
  );
}
