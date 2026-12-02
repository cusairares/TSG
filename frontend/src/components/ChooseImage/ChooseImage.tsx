import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { useMainStore } from '../../hooks/useMainStore'
import './ChooseImage.css'

const MAX_SIGNATURE_BYTES = 500 * 1024
const ALLOWED_TYPES = ['image/png', 'image/jpeg']

function ChooseImage() {
  const signatureBlob = useMainStore((state) => state.signatureBlob)
  const setSignatureBlob = useMainStore((state) => state.setSignatureBlob)
  const [error, setError] = useState('')

  const previewUrl = useMemo(
    () => (signatureBlob ? URL.createObjectURL(signatureBlob) : null),
    [signatureBlob],
  )

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null

    if (!file) {
      setSignatureBlob(null)
      setError('')
      return
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setSignatureBlob(null)
      setError('Only PNG and JPEG images are allowed')
      return
    }

    if (file.size > MAX_SIGNATURE_BYTES) {
      setSignatureBlob(null)
      setError('Image must be at most 500KB')
      return
    }

    setError('')
    setSignatureBlob(file)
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
      {previewUrl ? <img className="choose-image-preview" src={previewUrl} alt="Signature preview" /> : null}
    </div>
  )
}

export default ChooseImage
