import { Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { SkipAuth } from '../../decorators/auth.decorator.js';
import { AuthSignIn } from '../../swagger/decorators/auth/auth-signin.js';
import { AuthRefresh } from '../../swagger/decorators/auth/auth-refresh.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @SkipAuth()
  @AuthSignIn()
  @SkipAuth()
  signIn(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.signIn(createAuthDto);
  }

  @SkipAuth()
  @AuthRefresh()
  @SkipAuth()
  refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refresh(refreshTokenDto.refresh_token);
  }
}
