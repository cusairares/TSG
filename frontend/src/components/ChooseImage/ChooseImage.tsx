import { useState, type ChangeEvent } from 'react'
import { useMainStore } from '../../hooks/useMainStore'
import './ChooseImage.css'

const MAX_SIGNATURE_BYTES = 500 * 1024
const ALLOWED_TYPES = ['image/png', 'image/jpeg']

function ChooseImage() {
  const signatureDataUrl = useMainStore((state) => state.signatureDataUrl)
  const setSignatureDataUrl = useMainStore((state) => state.setSignatureDataUrl)
  const [error, setError] = useState('')

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null

    if (!file) {
      setSignatureDataUrl(null)
      setError('')
      return
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setSignatureDataUrl(null)
      setError('Only PNG and JPEG images are allowed')
      return
    }

    if (file.size > MAX_SIGNATURE_BYTES) {
      setSignatureDataUrl(null)
      setError('Image must be at most 500KB')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setError('')
        setSignatureDataUrl(reader.result)
      }
    }
    reader.onerror = () => {
      setSignatureDataUrl(null)
      setError('Failed to read image')
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="choose-image">
      <div className="choose-image-field">
        <input
          type="file"
          accept="image/png,image/jpeg"
          className={error ? 'choose-image-input input-error' : 'choose-image-input'}
          onChange={handleFileChange}
        />
        <span className="choose-image-error">{error}</span>
      </div>
      {signatureDataUrl ? (
        <img className="choose-image-preview" src={signatureDataUrl} alt="Signature preview" />
      ) : null}
    </div>
  )
}

export default ChooseImage
