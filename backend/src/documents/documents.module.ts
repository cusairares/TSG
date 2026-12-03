import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DOCUMENT_REPOSITORY } from '../interfaces/IRepository';
import { DocumentRepository } from '../repositories/document.repository';
import { Student } from '../students/entities/student.entity';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { Document } from './entities/document.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Document, Student])],
  controllers: [DocumentsController],
  // Providers are injectable inside this module; the concrete class is bound once here
  providers: [
    DocumentsService,
    { provide: DOCUMENT_REPOSITORY, useClass: DocumentRepository },
  ],
  // Exports expose tokens to importing modules without re-specifying the concrete class
  exports: [DOCUMENT_REPOSITORY],
})
export class DocumentsModule {}
