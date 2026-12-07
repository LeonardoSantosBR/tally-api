import { applyDecorators, Post, UseInterceptors } from '@nestjs/common';
import { SkipAuth } from '../../../decorators/auth.decorator.js';
import {
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiOperation,
  getSchemaPath,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateUserDto } from '../../../modules/users/dto/create-user.dto.js';

export function UsersPost() {
  return applyDecorators(
    SkipAuth(),
    Post(),
    ApiOperation({ summary: 'Create User' }),
    ApiConsumes('multipart/form-data'),
    ApiExtraModels(CreateUserDto),
    ApiBody({
      schema: {
        allOf: [
          { $ref: getSchemaPath(CreateUserDto) },
          {
            type: 'object',
            properties: {
              avatar: {
                type: 'string',
                format: 'binary',
              },
            },
          },
        ],
      },
    }),
    UseInterceptors(
      FileInterceptor('avatar', {
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: (_request, file, callback) => {
          callback(null, /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype));
        },
      }),
    ),
  );
}
