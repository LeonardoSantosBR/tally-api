import { applyDecorators, Patch, UseInterceptors } from '@nestjs/common';
import {
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiOperation,
  getSchemaPath,
} from '@nestjs/swagger';
import { UpdateUserDto } from '../../../modules/users/dto/update-user.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';

export function UsersPatchById() {
  return applyDecorators(
    Patch(':id'),
    ApiOperation({ summary: 'Patch User by ID.' }),
    ApiConsumes('multipart/form-data'),
    ApiExtraModels(UpdateUserDto),
    ApiBody({
      schema: {
        allOf: [
          { $ref: getSchemaPath(UpdateUserDto) },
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
