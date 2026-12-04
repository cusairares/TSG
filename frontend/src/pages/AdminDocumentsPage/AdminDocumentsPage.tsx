import type { Course } from '../../types/courses'
import './AdminDocumentsPage.css'

export type AdminDocumentRow = {
  id: string
  studentName: string
  course: Course
  createdAt: string
  signatureUrl?: string | null
}

export type SortBy = 'date' | 'name'
export type SortOrder = 'asc' | 'desc'

export type AdminDocumentsPageProps = {
  documents?: AdminDocumentRow[]
  page?: number
  totalPages?: number
  sortBy?: SortBy
  order?: SortOrder
  onSortChange?: (sortBy: SortBy, order: SortOrder) => void
  onPageChange?: (page: number) => void
  onDownload?: (id: string) => void
  onLogout?: () => void
}

function AdminDocumentsPage({
  documents = [],
  page = 1,
  totalPages = 1,
  sortBy = 'date',
  order = 'desc',
  onSortChange,
  onPageChange,
  onDownload,
  onLogout,
}: AdminDocumentsPageProps) {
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
              <label className="admin-sort-label">
                Sort by
                <select
                  className="admin-select"
                  value={sortBy}
                  onChange={(e) => onSortChange?.(e.target.value as SortBy, order)}
                >
                  <option value="date">Date</option>
                  <option value="name">Student</option>
                </select>
              </label>
              <label className="admin-sort-label">
                Order
                <select
                  className="admin-select"
                  value={order}
                  onChange={(e) => onSortChange?.(sortBy, e.target.value as SortOrder)}
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </select>
              </label>
            </div>
          </div>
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
              <tbody>
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="admin-empty-cell">
                      No signed documents yet
                    </td>
                  </tr>
                ) : (
                  documents.map((doc) => (
                    <tr key={doc.id}>
                      <td className="admin-student-cell">{doc.studentName}</td>
                      <td>
                        <span className="admin-course-badge">{doc.course}</span>
                      </td>
                      <td>
                        {doc.signatureUrl ? (
                          <img
                            className="admin-signature-image"
                            src={doc.signatureUrl}
                            alt={`${doc.studentName} signature`}
                          />
                        ) : (
                          <span className="admin-signature-placeholder">No signature</span>
                        )}
                      </td>
                      <td className="admin-date-cell">{doc.createdAt}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-download-button"
                          onClick={() => onDownload?.(doc.id)}
                        >
                          Download
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="admin-pagination">
            <button
              type="button"
              className="admin-page-button"
              disabled={page <= 1}
              onClick={() => onPageChange?.(page - 1)}
            >
              Previous
            </button>
            <span className="admin-pagination-info">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="admin-page-button"
              disabled={page >= totalPages}
              onClick={() => onPageChange?.(page + 1)}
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
