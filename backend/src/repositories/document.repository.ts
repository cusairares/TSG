import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Document } from '../documents/entities/document.entity';
import {
  AddDocumentInput,
  DocumentListItem,
  IRepository,
  ViewDocumentRequest,
  ViewDocumentResponse,
} from '../interfaces/IRepository';
import { Student } from '../students/entities/student.entity';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

@Injectable()
export class DocumentRepository implements IRepository {
  private readonly dataSource: DataSource;

  constructor(dataSource: DataSource) {
    this.dataSource = dataSource;
  }

  async add(input: AddDocumentInput): Promise<Document> {
    return this.dataSource.transaction(async (manager) => {
      const student = manager.create(Student, {
        name: input.student.name,
        surname: input.student.surname,
        email: input.student.email,
        course: input.student.course,
        observations: input.student.observations?.trim() || null,
      });
      const savedStudent = await manager.save(Student, student);

      const document = manager.create(Document, {
        student: savedStudent,
        pdf: input.pdf,
        signature: input.signature,
      });
      return manager.save(Document, document);
    });
  }

  async view(request: ViewDocumentRequest = {}): Promise<ViewDocumentResponse> {
    const sortBy = request.sortBy ?? 'date';
    const order = request.order ?? (sortBy === 'name' ? 'asc' : 'desc');
    const direction = order === 'asc' ? 'ASC' : 'DESC';
    const page = Math.max(1, Math.floor(request.page ?? DEFAULT_PAGE));
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(1, Math.floor(request.limit ?? DEFAULT_LIMIT)),
    );

    const qb = this.dataSource
      .getRepository(Document)
      .createQueryBuilder('document')
      .innerJoin('document.student', 'student')
      .select([
        'document.id',
        'document.createdAt',
        'student.id',
        'student.name',
        'student.surname',
        'student.course',
      ]);

    if (sortBy === 'name') {
      qb.orderBy('student.name', direction)
        .addOrderBy('student.surname', direction)
        .addOrderBy('document.createdAt', 'DESC');
    } else {
      qb.orderBy('document.createdAt', direction);
    }

    const [documents, total] = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const items: DocumentListItem[] = documents.map((document) => ({
      id: document.id,
      studentName:
        `${document.student.name} ${document.student.surname}`.trim(),
      course: document.student.course,
      createdAt: document.createdAt,
    }));

    return { items, total };
  }

  async findPdfById(id: string): Promise<Buffer | null> {
    const document = await this.dataSource
      .getRepository(Document)
      .createQueryBuilder('document')
      .select(['document.id', 'document.pdf'])
      .where('document.id = :id', { id })
      .getOne();

    return document?.pdf ?? null;
  }

  async findSignatureById(id: string): Promise<Buffer | null> {
    const document = await this.dataSource
      .getRepository(Document)
      .createQueryBuilder('document')
      .select(['document.id', 'document.signature'])
      .where('document.id = :id', { id })
      .getOne();

    return document?.signature ?? null;
  }
}
