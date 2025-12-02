import { Body, Controller, Post, UseGuards, Request, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: CreateAuthDto) {
    return this.authService.register(dto);
  }

  @Post('login')
async login(@Body() dto: LoginAuthDto) {
  const valid = await this.authService.validateUser(dto.email, dto.password);

  if (!valid) {
    throw new UnauthorizedException('You are not registered');
  }

  return this.authService.login(valid);
}

}


