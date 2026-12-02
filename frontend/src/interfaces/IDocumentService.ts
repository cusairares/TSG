import type { Student } from '../types/student.ts'

export interface IDocumentService {
  preview(student: Student): Promise<string>
  sign(student: Student, signature: Blob): Promise<string>
}
