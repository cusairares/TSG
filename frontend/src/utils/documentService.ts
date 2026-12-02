import type { IDocumentService } from '../interfaces/IDocumentService.ts'
import type { Student } from '../types/student.ts'

export class DocumentService implements IDocumentService {
  private readonly baseUrl: string

  constructor(baseUrl: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000') {
    this.baseUrl = baseUrl
  }

  preview(student: Student): Promise<string> {
    return this.fetchPdfUrl('/api/v1/documents/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    })
  }

  sign(student: Student, signature: Blob): Promise<string> {
    const formData = new FormData()
    formData.append('name', student.name)
    formData.append('surname', student.surname)
    formData.append('email', student.email)
    formData.append('course', student.course)
    if (student.observations !== null) {
      formData.append('observations', student.observations)
    }
    formData.append('signature', signature)

    return this.fetchPdfUrl('/api/v1/documents', {
      method: 'POST',
      body: formData,
    })
  }

  private async fetchPdfUrl(path: string, init: RequestInit): Promise<string> {
    const response = await fetch(`${this.baseUrl}${path}`, init)

    if (!response.ok) {
      throw new Error(`Document request failed with status ${response.status}`)
    }

    const blob = await response.blob()
    return URL.createObjectURL(blob)
  }
}

export const documentService: IDocumentService = new DocumentService()
