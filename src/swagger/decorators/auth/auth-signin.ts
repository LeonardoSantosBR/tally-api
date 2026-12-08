import { applyDecorators, Post } from '@nestjs/common';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { CreateAuthDto } from '../../../modules/auth/dto/create-auth.dto.js';
import { SkipAuth } from '../../../decorators/auth.decorator.js';

export function AuthSignIn() {
  return applyDecorators(
    SkipAuth(),
    Post('signin'),
    ApiOperation({ summary: 'Sign in' }),
    ApiBody({ type: CreateAuthDto }),
  );
}
