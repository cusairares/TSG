import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {} from 'multer';
import PDFDocument from 'pdfkit';
import {
  DOCUMENT_REPOSITORY,
  type IRepository,
  type ViewDocumentRequest,
  type ViewDocumentResponse,
} from '../interfaces/IRepository';
import { StudentRequest } from './dto/student-request';

const MAX_SIGNATURE_BYTES = 500 * 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function detectSignatureMimeType(
  buffer: Buffer,
): 'image/png' | 'image/jpeg' | null {
  if (
    buffer.length >= PNG_MAGIC.length &&
    buffer.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)
  ) {
    return 'image/png';
  }
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return 'image/jpeg';
  }
  return null;
}

@Injectable()
export class DocumentsService {
  private readonly repository: IRepository;

  constructor(
    @Inject(DOCUMENT_REPOSITORY)
    repository: IRepository,
  ) {
    this.repository = repository;
  }

  preview(student: StudentRequest, signature?: Buffer): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      doc.text(`Name: ${student.name}`);
      doc.text(`Surname: ${student.surname}`);
      doc.text(`Email: ${student.email}`);
      doc.text(`Course: ${student.course}`);
      doc.moveDown();
      doc.text(
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      );

      if (signature) {
        doc.moveDown();
        const x = doc.page.width - doc.page.margins.right - 200;
        doc.image(signature, x, doc.y, { fit: [200, 100], align: 'right' });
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
    if (!detectSignatureMimeType(file.buffer)) {
      throw new BadRequestException('Signature must be a PNG or JPEG image');
    }

    const pdf = await this.preview(studentRequest, file.buffer);

    const savedDocument = await this.repository.add({
      student: studentRequest,
      pdf,
      signature: file.buffer,
    });

    return { id: savedDocument.id, pdf };
  }

  async getDocumentFile(id: string): Promise<Buffer> {
    const pdf = await this.repository.findPdfById(id);
    if (!pdf) {
      throw new NotFoundException('Document not found');
    }
    return pdf;
  }

  async getDocumentSignature(
    id: string,
  ): Promise<{ buffer: Buffer; mimeType: string }> {
    const buffer = await this.repository.findSignatureById(id);
    if (!buffer || buffer.length === 0) {
      throw new NotFoundException('Signature not found');
    }
    return {
      buffer,
      mimeType: detectSignatureMimeType(buffer) ?? 'application/octet-stream',
    };
  }

  viewDocuments(request: ViewDocumentRequest): Promise<ViewDocumentResponse> {
    return this.repository.view(request);
  }
}
