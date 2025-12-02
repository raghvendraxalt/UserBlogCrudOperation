import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { CreateAuthDto } from './dto/create-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * Validate user credentials during login.
   * Returns user (without password) if valid, otherwise null.
   */
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    // Remove password before returning
    const { password: _, ...result } = user;
    return result;
  }

  /**
   * Generate JWT + send success message.
   */
  async login(user: any) {
    const payload = { sub: user.id, email: user.email };

    return {
      message: 'Login successful',
      access_token: this.jwtService.sign(payload),
    };
  }

  /**
   * Register user → ensure email is unique → return JWT + success message.
   */
  async register(dto: CreateAuthDto) {
    // Check if email already exists
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException('Email already in use');
    }

    // Create new user
    const createdUser = await this.usersService.create({
      email: dto.email,
      password: dto.password,
      name: dto.name,
    });

    // Generate token using login() method
    const loginResponse = await this.login(createdUser);

    return {
      ...loginResponse,
      message: 'Registration successful', // override login message
    };
  }
}
