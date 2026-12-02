import { useEffect, useState } from 'react'
import ChooseImage from '../../components/ChooseImage/ChooseImage'
import Header from '../../components/Header/Header'
import LiveSignature from '../../components/LiveSignature/LiveSignature'
import StudentForm from '../../components/StudentForm/StudentForm'
import { useMainStore } from '../../hooks/useMainStore'
import './MainPage.css'

function MainPage() {
  const dirty = useMainStore((state) => state.dirty)
  const student = useMainStore((state) => state.student)
  const previewPdfUrl = useMainStore((state) => state.previewPdfUrl)
  const signedPdfUrl = useMainStore((state) => state.signedPdfUrl)
  const signatureBlob = useMainStore((state) => state.signatureBlob)
  const sign = useMainStore((state) => state.sign)
  const [isImageMode, setIsImageMode] = useState(true)

  useEffect(() => {
    const persistedStudent = useMainStore.getState().student
    if (persistedStudent !== null) {
      void persistedStudent
    }
  }, [])

  const activePdfUrl = signedPdfUrl ?? previewPdfUrl

  async function handleSign() {
    if (!student || !signatureBlob) {
      return
    }
    await sign(student, signatureBlob)
  }

  return (
    <div className="main-page">
      <Header />
      <div className="main-page-content">
        <div className="main-page-left">
          <StudentForm />
          {!dirty && previewPdfUrl ? (
            <div className="signature-panel">
              <label className="signature-mode-toggle">
                <input
                  type="checkbox"
                  checked={isImageMode}
                  onChange={(e) => setIsImageMode(e.target.checked)}
                />
                {isImageMode ? 'Image signature' : 'Live signature'}
              </label>
              {isImageMode ? <ChooseImage /> : <LiveSignature />}
              <button
                type="button"
                className="signature-submit"
                disabled={!student || !signatureBlob}
                onClick={handleSign}
              >
                Sign
              </button>
            </div>
          ) : null}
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
