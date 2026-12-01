import { Module } from '@nestjs/common';
import { PdfService } from '../pdf/pdf.service';
import { DocumentsController } from './documents.controller';

@Module({
  controllers: [DocumentsController],
  providers: [PdfService],
})
export class DocumentsModule {}
