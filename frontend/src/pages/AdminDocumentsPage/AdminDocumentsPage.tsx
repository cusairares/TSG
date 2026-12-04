import { useEffect, useState } from 'react'
import Dropdown from '../../components/Dropdown/Dropdown.tsx'
import type { DocumentListItem, DocumentSortBy, SortOrder } from '../../types/document.ts'
import { documentService } from '../../utils/documentService.ts'
import './AdminDocumentsPage.css'

const PAGE_SIZE = 20

const SORT_BY_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'name', label: 'Student' },
] as const

const ORDER_OPTIONS = [
  { value: 'desc', label: 'Descending' },
  { value: 'asc', label: 'Ascending' },
] as const

function formatDate(value: string): string {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? value : d.toLocaleString()
}

export type AdminDocumentsPageProps = {
  onLogout?: () => void
}

function AdminDocumentsPage({ onLogout }: AdminDocumentsPageProps) {
  const [documents, setDocuments] = useState<DocumentListItem[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState<DocumentSortBy>('date')
  const [order, setOrder] = useState<SortOrder>('desc')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [failedSignatures, setFailedSignatures] = useState<Record<string, true>>({})

  // Triggers whenever page, sortBy, or order changes to refetch the document list and abort stale requests
  useEffect(() => {
    const controller = new AbortController()

    documentService
      .viewDocuments({ page, limit: PAGE_SIZE, sortBy, order }, controller.signal)
      .then((result) => {
        setDocuments(result.items)
        setTotal(result.total)
        setFailedSignatures({})
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        setError('Failed to load documents')
        setLoading(false)
      })

    return () => controller.abort()
  }, [page, sortBy, order])

  function handleSortByChange(next: DocumentSortBy) {
    if (next === sortBy) {
      return
    }
    setLoading(true)
    setError(null)
    setSortBy(next)
    setPage(1)
  }

  function handleOrderChange(next: SortOrder) {
    if (next === order) {
      return
    }
    setLoading(true)
    setError(null)
    setOrder(next)
    setPage(1)
  }

  function handlePageChange(next: number) {
    if (next === page) {
      return
    }
    setLoading(true)
    setError(null)
    setPage(next)
  }

  async function handleDownload(id: string) {
    setDownloadingId(id)
    setDownloadError(null)
    let url: string | null = null
    try {
      url = await documentService.downloadDocument(id)
      const link = document.createElement('a')
      link.href = url
      link.download = `document-${id}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      setDownloadError('Failed to download document')
    } finally {
      if (url !== null) {
        const objectUrl = url
        setTimeout(() => URL.revokeObjectURL(objectUrl), 0)
      }
      setDownloadingId(null)
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  let tableBodyContent
  if (loading) {
    tableBodyContent = (
      <tr>
        <td colSpan={5} className="admin-empty-cell">
          Loading...
        </td>
      </tr>
    )
  } else if (error) {
    tableBodyContent = (
      <tr>
        <td colSpan={5} className="admin-empty-cell">
          {error}
        </td>
      </tr>
    )
  } else if (documents.length === 0) {
    tableBodyContent = (
      <tr>
        <td colSpan={5} className="admin-empty-cell">
          No signed documents yet
        </td>
      </tr>
    )
  } else {
    tableBodyContent = documents.map((doc) => (
      <tr key={doc.id}>
        <td className="admin-student-cell">{doc.studentName}</td>
        <td>
          <span className="admin-course-badge">{doc.course}</span>
        </td>
        <td>
          {failedSignatures[doc.id] ? (
            <span className="admin-signature-placeholder">No signature</span>
          ) : (
            <img
              src={documentService.fetchSignatureUrl(doc.id)}
              alt={`${doc.studentName} signature`}
              className="admin-signature-image"
              loading="lazy"
              onError={() =>
                setFailedSignatures((prev) => ({ ...prev, [doc.id]: true }))
              }
            />
          )}
        </td>
        <td className="admin-date-cell">{formatDate(doc.createdAt)}</td>
        <td>
          <button
            type="button"
            className="admin-download-button"
            disabled={downloadingId !== null}
            onClick={() => void handleDownload(doc.id)}
          >
            {downloadingId === doc.id ? 'Downloading...' : 'Download'}
          </button>
        </td>
      </tr>
    ))
  }

  return (
    <div className="admin-documents-page">
      <header className="admin-header">
        <h1 className="admin-header-title">Signed Documents</h1>
        <button type="button" className="admin-logout-button" onClick={onLogout}>
          Logout
        </button>
      </header>
      <div className="admin-documents-content">
        <section className="admin-documents-card">
          <div className="admin-documents-toolbar">
            <div className="admin-sort-controls">
              <Dropdown
                label="Sort by"
                value={sortBy}
                options={SORT_BY_OPTIONS}
                onChange={handleSortByChange}
              />
              <Dropdown
                label="Order"
                value={order}
                options={ORDER_OPTIONS}
                onChange={handleOrderChange}
              />
            </div>
          </div>
          {downloadError ? <p role="alert">{downloadError}</p> : null}
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Signature</th>
                  <th>Created At</th>
                  <th>Document</th>
                </tr>
              </thead>
              <tbody>{tableBodyContent}</tbody>
            </table>
          </div>
          <div className="admin-pagination">
            <button
              type="button"
              className="admin-page-button"
              disabled={loading || page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Previous
            </button>
            <span className="admin-pagination-info">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="admin-page-button"
              disabled={loading || page >= totalPages}
              onClick={() => handlePageChange(page + 1)}
            >
              Next
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminDocumentsPage
