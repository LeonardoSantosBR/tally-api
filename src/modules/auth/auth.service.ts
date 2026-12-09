import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { UsersRepository } from '../users/users.repository.js';
import { HashService } from '../../services/hash.service.js';
import { requiredEnvironment } from '../../config/environment.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn({ email, password }: CreateAuthDto) {
    const user = await this.usersRepository.findByEmail(email);
    const passwordMatches = user
      ? await this.hashService.compare(password, user.password)
      : false;

    if (!user || !passwordMatches)
      throw new UnauthorizedException('Invalid email or password');

    return this.createTokenPair(user.id, user.email);
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync<{
        sub: string;
        email: string;
      }>(refreshToken, { secret: this.refreshSecret });
      const user = await this.usersRepository.findById(payload.sub);

      if (!user) throw new UnauthorizedException('Invalid refresh token');
      return this.createTokenPair(user.id, user.email);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private createTokenPair(userId: string, email: string) {
    const payload = { sub: userId, email };
    return {
      access_token: this.jwtService.sign(payload, {
        secret: this.accessSecret,
        expiresIn: this.accessTokenTtl,
      }),
      refresh_token: this.jwtService.sign(payload, {
        secret: this.refreshSecret,
        expiresIn: this.refreshTokenTtl,
      }),
    };
  }

  private get accessSecret() {
    return requiredEnvironment('JWT_ACCESS_SECRET');
  }

  private get refreshSecret() {
    return requiredEnvironment('JWT_REFRESH_SECRET');
  }

  private get accessTokenTtl() {
    return Number(process.env.JWT_ACCESS_TTL_SECONDS ?? 86400);
  }

  private get refreshTokenTtl() {
    return Number(process.env.JWT_REFRESH_TTL_SECONDS ?? 604800);
  }
}
