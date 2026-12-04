import {
  Body,
  Controller,
  Header,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import type {} from 'multer';
import { DocumentsService } from './documents.service';
import { StudentRequest } from './dto/student-request';

// Decorator that wraps route metadata ('documents') for this controller class
@Controller('documents')
export class DocumentsController {
  private readonly documentsService: DocumentsService;

  constructor(documentsService: DocumentsService) {
    this.documentsService = documentsService;
  }

  @Post('preview')
  // Overrides POST default 201 to 200 because nothing is created in the database
  @HttpCode(HttpStatus.OK)
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'inline; filename="preview.pdf"')
  async preview(@Body() body: StudentRequest): Promise<StreamableFile> {
    const buffer = await this.documentsService.preview(body);
    return new StreamableFile(buffer);
  }

  @Post('sign')
  @UseInterceptors(
    FileInterceptor('signature', { limits: { fileSize: 500 * 1024 } }),
  )
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'inline; filename="signed.pdf"')
  async sign(
    @Body() body: StudentRequest,
    @UploadedFile() signature: Express.Multer.File | undefined,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    const { id, pdf } = await this.documentsService.sign(body, signature);
    res.setHeader('X-Document-Id', id);
    return new StreamableFile(pdf);
  }
}
