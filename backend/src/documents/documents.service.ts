import { BadRequestException, Injectable } from '@nestjs/common';
import type {} from 'multer';
import PDFDocument from 'pdfkit';
import { DataSource } from 'typeorm';
import { Student } from '../students/entities/student.entity';
import { StudentRequest } from './dto/student-request';
import { Document } from './entities/document.entity';

const MAX_SIGNATURE_BYTES = 500 * 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function isPngOrJpeg(buffer: Buffer): boolean {
  if (
    buffer.length >= PNG_MAGIC.length &&
    buffer.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)
  ) {
    return true;
  }
  return (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  );
}

@Injectable()
export class DocumentsService {
  private readonly dataSource: DataSource;

  constructor(dataSource: DataSource) {
    this.dataSource = dataSource;
  }

  preview(student: StudentRequest, signature?: Buffer): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      doc.text(`${student.name} ${student.surname}`);
      doc.text(student.email);
      doc.moveDown();
      doc.text(
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      );

      if (signature) {
        doc.moveDown();
        doc.image(signature, { fit: [200, 100] });
      }

      doc.end();
    });
  }

  async sign(
    studentRequest: StudentRequest,
    file: Express.Multer.File | undefined,
  ): Promise<{ id: string; pdf: Buffer }> {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('Signature image is required');
    }
    if (file.buffer.length > MAX_SIGNATURE_BYTES) {
      throw new BadRequestException('Signature image exceeds 500KB limit');
    }
    if (!isPngOrJpeg(file.buffer)) {
      throw new BadRequestException('Signature must be a PNG or JPEG image');
    }

    const pdf = await this.preview(studentRequest, file.buffer);

    const savedDocument = await this.dataSource.transaction(async (manager) => {
      const student = manager.create(Student, {
        name: studentRequest.name,
        surname: studentRequest.surname,
        email: studentRequest.email,
        course: studentRequest.course,
        observations: studentRequest.observations?.trim() || null,
      });
      const savedStudent = await manager.save(Student, student);

      const document = manager.create(Document, {
        student: savedStudent,
        pdf,
        signature: file.buffer,
      });
      return manager.save(Document, document);
    });

    return { id: savedDocument.id, pdf };
  }
}
