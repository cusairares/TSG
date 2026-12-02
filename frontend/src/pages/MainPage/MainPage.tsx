import { useEffect } from 'react'
import Header from '../../components/Header/Header'
import StudentForm from '../../components/StudentForm/StudentForm'
import { useMainStore } from '../../hooks/useMainStore'
import './MainPage.css'

function MainPage() {
  const dirty = useMainStore((state) => state.dirty)
  const previewPdfUrl = useMainStore((state) => state.previewPdfUrl)

  useEffect(() => {
    const persistedStudent = useMainStore.getState().student
    if (persistedStudent !== null) {
      void persistedStudent
    }
  }, [])

  return (
    <div className="main-page">
      <Header />
      <div className="main-page-content">
        <div className="main-page-left">
          <StudentForm />
        </div>
        <div className="main-page-right">
          {!dirty && previewPdfUrl ? (
            <iframe className="pdf-preview" src={previewPdfUrl} title="Document Preview" />
          ) : (
            <div className="pdf-placeholder">Here would be the generated file</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MainPage
