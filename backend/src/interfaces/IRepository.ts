import { Document } from '../documents/entities/document.entity';
import { Course } from '../students/entities/course.enum';

export type DocumentSortBy = 'date' | 'name';
export type SortOrder = 'asc' | 'desc';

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

export interface ViewDocumentsQuery {
  sortBy?: DocumentSortBy;
  order?: SortOrder;
  page?: number;
  limit?: number;
}

export interface DocumentListItem {
  id: string;
  studentName: string;
  course: Course;
  createdAt: Date;
}

export interface ViewDocumentsResult {
  items: DocumentListItem[];
  total: number;
}

// Unique runtime DI token for injecting IRepository
export const DOCUMENT_REPOSITORY = Symbol('DOCUMENT_REPOSITORY');

export interface IRepository {
  add(input: AddDocumentInput): Promise<Document>;
  view(query?: ViewDocumentsQuery): Promise<ViewDocumentsResult>;
}
