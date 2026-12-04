import type { ViewDocumentRequest, ViewDocumentResponse } from '../types/document.ts'
import type { Student } from '../types/student.ts'

export interface IDocumentService {
  preview(student: Student): Promise<string>
  sign(student: Student, signature: Blob): Promise<string>
  viewDocuments(request?: ViewDocumentRequest, signal?: AbortSignal): Promise<ViewDocumentResponse>
  downloadDocument(id: string): Promise<string>
  fetchSignatureUrl(id: string): string
}
