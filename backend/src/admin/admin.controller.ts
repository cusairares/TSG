import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import { ViewDocumentRequest } from '../documents/dto/view-document-request';
import type { ViewDocumentResponse } from '../interfaces/IRepository';
import { AdminService } from './admin.service';
import { AdminLoginDto } from './dto/admin-login.dto';

@Controller('admin')
export class AdminController {
  private readonly adminService: AdminService;

  constructor(adminService: AdminService) {
    this.adminService = adminService;
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() body: AdminLoginDto): { ok: boolean } {
    return this.adminService.login(body);
  }

  @Get('documents')
  viewDocuments(
    @Query() request: ViewDocumentRequest,
  ): Promise<ViewDocumentResponse> {
    return this.adminService.viewDocuments(request);
  }
}
