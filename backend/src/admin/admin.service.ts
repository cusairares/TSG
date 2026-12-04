import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DOCUMENT_REPOSITORY,
  type IRepository,
  type ViewDocumentRequest,
  type ViewDocumentResponse,
} from '../interfaces/IRepository';
import { AdminLoginDto } from './dto/admin-login.dto';

@Injectable()
export class AdminService {
  private readonly configService: ConfigService;
  private readonly repository: IRepository;

  constructor(
    configService: ConfigService,
    @Inject(DOCUMENT_REPOSITORY)
    repository: IRepository,
  ) {
    this.configService = configService;
    this.repository = repository;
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

  viewDocuments(request: ViewDocumentRequest): Promise<ViewDocumentResponse> {
    return this.repository.view(request);
  }
}
