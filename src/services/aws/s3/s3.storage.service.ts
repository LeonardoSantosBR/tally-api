import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';

@Injectable()
export class S3StorageService {
  private readonly avatar_images_bucket = process.env.S3_PROFILE_IMAGES_BUCKET;
  private readonly client = new S3Client({
    region: process.env.AWS_DEFAULT_REGION,
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? 'test',
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? 'test',
    },
  });

  async uploadAvatar(userId: string, file: Express.Multer.File) {
    try {
      const extension =
        extname(file.originalname) || this.extensionFromMime(file.mimetype);
      const key = `users/${userId}/avatar-${randomUUID()}${extension}`;
      await this.client.send(
        new PutObjectCommand({
          Bucket: this.avatar_images_bucket,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
        }),
      );
      return key;
    } catch (error) {
      console.error('Avatar upload error:', error);
      throw new InternalServerErrorException('Could not upload avatar');
    }
  }

  getAvatarUrl(avatarPath: string | null) {
    if (!avatarPath) return null;

    const endpoint = process.env.S3_ENDPOINT?.replace(/\/+$/, '');
    if (!endpoint || !this.avatar_images_bucket) return avatarPath;

    return `${endpoint}/${this.avatar_images_bucket}/${avatarPath}`;
  }

  private extensionFromMime(mimetype: string) {
    const extensions: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif',
    };
    return extensions[mimetype] ?? '';
  }
}
