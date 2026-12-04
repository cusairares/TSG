import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AdminLoginDto } from './dto/admin-login.dto';

@Injectable()
export class AdminService {
  private readonly configService: ConfigService;

  constructor(configService: ConfigService) {
    this.configService = configService;
  }

  login(dto: AdminLoginDto): { ok: boolean } {
    const email = this.configService.get<string>('ADMIN_EMAIL');
    const password = this.configService.get<string>('ADMIN_PASSWORD');

    if (
      !email ||
      !password ||
      dto.email.trim() !== email.trim() ||
      dto.password !== password
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { ok: true };
  }
}
