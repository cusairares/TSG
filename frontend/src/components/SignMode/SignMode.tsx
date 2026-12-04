import { useMainStore } from '../../hooks/useMainStore'
import { SignMode as SignModeEnum } from '../../types/signMode'
import ChooseImage from '../ChooseImage/ChooseImage'
import LiveSignature from '../LiveSignature/LiveSignature'
import './SignMode.css'

function SignMode() {
  const signMode = useMainStore((state) => state.signMode)
  const setSignMode = useMainStore((state) => state.setSignMode)
  const student = useMainStore((state) => state.student)
  const signatureDataUrl = useMainStore((state) => state.signatureDataUrl)
  const sign = useMainStore((state) => state.sign)

  async function handleSign() {
    if (!student || !signatureDataUrl) {
      return
    }
    await sign(student, signatureDataUrl)
  }

  return (
    <div className="sign-mode">
      <div className="sign-mode-header" role="group" aria-label="Signature mode">
        <button
          type="button"
          className={signMode === SignModeEnum.IMAGE ? 'sign-mode-button active' : 'sign-mode-button'}
          aria-pressed={signMode === SignModeEnum.IMAGE}
          onClick={() => setSignMode(SignModeEnum.IMAGE)}
        >
          Image Signature
        </button>
        <button
          type="button"
          className={signMode === SignModeEnum.LIVE ? 'sign-mode-button active' : 'sign-mode-button'}
          aria-pressed={signMode === SignModeEnum.LIVE}
          onClick={() => setSignMode(SignModeEnum.LIVE)}
        >
          Live Signature
        </button>
      </div>
      {signMode === SignModeEnum.IMAGE ? <ChooseImage /> : <LiveSignature />}
      <button
        type="button"
        className="sign-mode-submit"
        disabled={!student || !signatureDataUrl}
        onClick={handleSign}
      >
        Sign
      </button>
    </div>
  )
}

export default SignMode
