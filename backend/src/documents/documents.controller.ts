import {
  Body,
  Controller,
  Header,
  HttpCode,
  HttpStatus,
  Post,
  StreamableFile,
} from '@nestjs/common';
import { PdfService } from '../pdf/pdf.service';
import { StudentRequest } from './dto/student-request';

// Decorator that wraps route metadata ('documents') for this controller class
@Controller('documents')
export class DocumentsController {
  private readonly pdfService: PdfService;

  constructor(pdfService: PdfService) {
    this.pdfService = pdfService;
  }

  @Post('preview')
  // Overrides POST default 201 to 200 because nothing is created in the database
  @HttpCode(HttpStatus.OK)
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'inline; filename="preview.pdf"')
  async preview(@Body() body: StudentRequest): Promise<StreamableFile> {
    const buffer = await this.pdfService.generatePreview(body);
    return new StreamableFile(buffer);
  }
}
