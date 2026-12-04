import type { IDocumentService } from '../interfaces/IDocumentService.ts'
import type { ViewDocumentRequest, ViewDocumentResponse } from '../types/document.ts'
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

    return this.fetchPdfUrl('/api/v1/documents/sign', {
      method: 'POST',
      body: formData,
    })
  }

  async viewDocuments(
    request: ViewDocumentRequest = {},
    signal?: AbortSignal,
  ): Promise<ViewDocumentResponse> {
    const params = new URLSearchParams()
    if (request.page !== undefined) {
      params.set('page', String(request.page))
    }
    if (request.limit !== undefined) {
      params.set('limit', String(request.limit))
    }
    if (request.sortBy !== undefined) {
      params.set('sortBy', request.sortBy)
    }
    if (request.order !== undefined) {
      params.set('order', request.order)
    }

    // URLSearchParams.toString() URL-encodes and joins set pairs with "&" (e.g. "page=1&order=desc"); the ternary prepends "?" only if non-empty
    const qs = params.toString()
    const response = await fetch(`${this.baseUrl}/api/v1/admin/documents${qs ? `?${qs}` : ''}`, {
      signal,
    })

    if (!response.ok) {
      throw new Error(`Document request failed with status ${response.status}`)
    }

    return (await response.json()) as ViewDocumentResponse
  }

  downloadDocument(id: string): Promise<string> {
    return this.fetchPdfUrl(`/api/v1/admin/documents/${encodeURIComponent(id)}/file`, {})
  }

  fetchSignatureUrl(id: string): string {
    return `${this.baseUrl}/api/v1/admin/documents/${encodeURIComponent(id)}/signature`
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
