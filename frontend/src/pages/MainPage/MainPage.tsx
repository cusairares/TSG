import { useEffect } from 'react'
import Header from '../../components/Header/Header'
import SignMode from '../../components/SignMode/SignMode'
import StudentForm from '../../components/StudentForm/StudentForm'
import { useMainStore } from '../../hooks/useMainStore'
import './MainPage.css'

function MainPage() {
  const dirty = useMainStore((state) => state.dirty)
  const previewPdfUrl = useMainStore((state) => state.previewPdfUrl)
  const signedPdfUrl = useMainStore((state) => state.signedPdfUrl)

  useEffect(() => {
    const { student, previewPdfUrl, preview } = useMainStore.getState()
    if (student !== null && previewPdfUrl === null) {
      void preview(student).catch(() => {})
    }
  }, [])

  const activePdfUrl = signedPdfUrl ?? previewPdfUrl

  return (
    <div className="main-page">
      <Header />
      <div className="main-page-content">
        <div className="main-page-left">
          <StudentForm />
          {!dirty && previewPdfUrl ? <SignMode /> : null}
        </div>
        <div className="main-page-right">
          {!dirty && activePdfUrl ? (
            <iframe className="pdf-preview" src={activePdfUrl} title="Document Preview" />
          ) : (
            <div className="pdf-placeholder">Here would be the generated file</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MainPage
