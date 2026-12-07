import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersRepository } from './users.repository.js';
import { S3StorageService } from '../../aws/services/s3.storage.service.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly s3Storage: S3StorageService,
  ) {}

  async create(createUserDto: CreateUserDto, avatar?: Express.Multer.File) {
    const existingUser = await this.usersRepository.findByEmail(
      createUserDto.email,
    );
    if (existingUser) throw new ConflictException('Email already registered');
    const user = await this.usersRepository.create(createUserDto);
    if (!avatar) return user;
    const avatarPath = await this.s3Storage.uploadAvatar(user.id, avatar);
    return this.usersRepository.update(user.id, { avatar_path: avatarPath });
  }

  findAll() {
    return this.usersRepository.findAll();
  }

  async findOne(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    avatar?: Express.Multer.File,
  ) {
    await this.findOne(id);
    const data: UpdateUserDto & { avatar_path?: string } = {
      ...updateUserDto,
    };
    if (avatar)
      data.avatar_path = await this.s3Storage.uploadAvatar(id, avatar);
    return this.usersRepository.update(id, data);
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.usersRepository.delete(id);
  }
}
