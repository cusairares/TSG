import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  StreamableFile,
} from '@nestjs/common';
import { DocumentsService } from '../documents/documents.service';
import { ViewDocumentRequest } from '../documents/dto/view-document-request';
import type { ViewDocumentResponse } from '../interfaces/IRepository';
import { AdminService } from './admin.service';
import { AdminLoginDto } from './dto/admin-login.dto';

@Controller('admin')
export class AdminController {
  private readonly adminService: AdminService;
  private readonly documentsService: DocumentsService;

  constructor(adminService: AdminService, documentsService: DocumentsService) {
    this.adminService = adminService;
    this.documentsService = documentsService;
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
    return this.documentsService.viewDocuments(request);
  }

  @Get('documents/:id/file')
  async downloadDocument(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<StreamableFile> {
    const pdf = await this.documentsService.getDocumentFile(id);
    // StreamableFile sets Content-Type and Content-Disposition headers directly without injecting Express Response
    return new StreamableFile(pdf, {
      type: 'application/pdf',
      disposition: `attachment; filename="document-${id}.pdf"`,
    });
  }

  @Get('documents/:id/signature')
  async getSignature(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<StreamableFile> {
    const { buffer, mimeType } =
      await this.documentsService.getDocumentSignature(id);
    return new StreamableFile(buffer, {
      type: mimeType,
      disposition: 'inline',
    });
  }
}
