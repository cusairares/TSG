import type { Course } from './courses.ts'

export type DocumentSortBy = 'date' | 'name'
export type SortOrder = 'asc' | 'desc'

export type DocumentListItem = {
  id: string
  studentName: string
  course: Course
  createdAt: string
}

export type ViewDocumentRequest = {
  page?: number
  limit?: number
  sortBy?: DocumentSortBy
  order?: SortOrder
}

export type ViewDocumentResponse = {
  items: DocumentListItem[]
  total: number
}
