import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersRepository } from './users.repository.js';
import { S3StorageService } from '../../services/aws/s3/s3.storage.service.js';
import { HashService } from '../../services/hash.service.js';
import { randomUUID } from 'node:crypto';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly s3StorageService: S3StorageService,
    private readonly hashService: HashService,
  ) {}

  async create(createUserDto: CreateUserDto, avatar?: Express.Multer.File) {
    const existingUser = await this.usersRepository.findByEmail(
      createUserDto.email,
    );
    if (existingUser) throw new ConflictException('Email already registered');
    const userId = randomUUID();
    const passwordHash = await this.hashService.encrypt(createUserDto.password);
    const avatarPath = avatar
      ? await this.s3StorageService.uploadAvatar(userId, avatar)
      : undefined;
    return this.usersRepository.create({
      ...createUserDto,
      id: userId,
      password: passwordHash,
      avatar_path: avatarPath,
    });
  }

  async findOne(id: string, requesterId?: string) {
    if (requesterId && requesterId !== id)
      throw new ForbiddenException('You can only access your own user');
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return {
      ...user,
      avatar_path: this.s3StorageService.getAvatarUrl(user.avatar_path),
    };
  }

  async update(
    id: string,
    requesterId: string,
    updateUserDto: UpdateUserDto,
    avatar?: Express.Multer.File,
  ) {
    await this.findOne(id, requesterId);
    const { password, ...userData } = updateUserDto;
    const securityData = await this.preparePasswordAndAvatar(
      id,
      password,
      avatar,
    );
    const data: UpdateUserDto & { avatar_path?: string } = {
      ...userData,
      ...securityData,
    };
    return this.usersRepository.update(id, data);
  }

  async remove(id: string, requesterId: string) {
    await this.findOne(id, requesterId);
    return this.usersRepository.delete(id);
  }

  private async preparePasswordAndAvatar(
    id: string,
    password?: string,
    avatar?: Express.Multer.File,
  ): Promise<{ password?: string; avatar_path?: string }> {
    const data: { password?: string; avatar_path?: string } = {};
    if (password) data.password = await this.hashService.encrypt(password);
    if (avatar)
      data.avatar_path = await this.s3StorageService.uploadAvatar(id, avatar);
    return data;
  }
}
