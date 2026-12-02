import { useRef, useState, type PointerEvent } from 'react'
import { useMainStore } from '../../hooks/useMainStore'
import './LiveSignature.css'

const CANVAS_WIDTH = 400
const CANVAS_HEIGHT = 150

function getPoint(canvas: HTMLCanvasElement, e: PointerEvent<HTMLCanvasElement>) {
  const rect = canvas.getBoundingClientRect()
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
  }
}

function LiveSignature() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)
  const [hasDrawn, setHasDrawn] = useState(false)
  const setSignatureBlob = useMainStore((state) => state.setSignatureBlob)

  function handlePointerDown(e: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      return
    }
    canvas.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    setHasDrawn(true)
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const { x, y } = getPoint(canvas, e)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function handlePointerMove(e: PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) {
      return
    }
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      return
    }
    const { x, y } = getPoint(canvas, e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function finishStroke(e: PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) {
      return
    }
    isDrawingRef.current = false
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId)
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        return
      }
      setSignatureBlob(blob)
    }, 'image/png')
  }

  function handleClear() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    setHasDrawn(false)
    setSignatureBlob(null)
  }

  return (
    <div className="live-signature">
      <div className="live-signature-box">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="live-signature-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        />
      </div>
      <button
        type="button"
        className="live-signature-clear"
        disabled={!hasDrawn}
        onClick={handleClear}
      >
        Clear
      </button>
    </div>
  )
}

export default LiveSignature
