import type {
  DocumentSortBy,
  SortOrder,
  ViewDocumentRequest,
} from '../documents/dto/view-document-request';
import { Document } from '../documents/entities/document.entity';
import { Course } from '../students/entities/course.enum';

export type { DocumentSortBy, SortOrder, ViewDocumentRequest };

export interface AddDocumentStudentInput {
  name: string;
  surname: string;
  email: string;
  course: Course;
  observations?: string | null;
}

export interface AddDocumentInput {
  student: AddDocumentStudentInput;
  pdf: Buffer;
  signature: Buffer;
}

export interface DocumentListItem {
  id: string;
  studentName: string;
  course: Course;
  createdAt: Date;
}

export interface ViewDocumentResponse {
  items: DocumentListItem[];
  total: number;
}

// Unique runtime DI token for injecting IRepository
export const DOCUMENT_REPOSITORY = Symbol('DOCUMENT_REPOSITORY');

export interface IRepository {
  add(input: AddDocumentInput): Promise<Document>;
  view(request?: ViewDocumentRequest): Promise<ViewDocumentResponse>;
  findPdfById(id: string): Promise<Buffer | null>;
  findSignatureById(id: string): Promise<Buffer | null>;
}
