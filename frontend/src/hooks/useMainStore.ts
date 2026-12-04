import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SignMode } from '../types/signMode.ts'
import type { Student } from '../types/student.ts'
import { documentService } from '../utils/documentService.ts'

type MainStore = {
  dirty: boolean
  student: Student | null
  previewPdfUrl: string | null
  signedPdfUrl: string | null
  signatureDataUrl: string | null
  signMode: SignMode
  setDirty: (dirty: boolean) => void
  setStudent: (student: Student | null) => void
  setSignatureDataUrl: (signatureDataUrl: string | null) => void
  setSignMode: (signMode: SignMode) => void
  preview: (student: Student) => Promise<void>
  sign: (student: Student, signatureDataUrl: string) => Promise<void>
}

function revokeUrl(url: string | null): void {
  if (url) {
    URL.revokeObjectURL(url)
  }
}

// Converts persisted base64 data URL back to binary bytes for DocumentService FormData upload
function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',')
  const mimeMatch = header.match(/data:([^;]+);base64/)
  const mime = mimeMatch?.[1] ?? 'image/png'
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: mime })
}

//create returns a function take takes in a state creator
//persist takes a state creator + options object => returns the wrapped state creator
export const useMainStore = create<MainStore>()(
  persist(
    (set, get) => ({
      dirty: true,
      student: null,
      previewPdfUrl: null,
      signedPdfUrl: null,
      signatureDataUrl: null,
      signMode: SignMode.IMAGE,
      setDirty: (dirty) => set({ dirty }),
      setStudent: (student) => set({ student }),
      setSignatureDataUrl: (signatureDataUrl) => set({ signatureDataUrl }),
      setSignMode: (signMode) => {
        if (get().signMode === signMode) {
          return
        }
        set({ signMode, signatureDataUrl: null })
      },
      preview: async (student) => {
        const nextUrl = await documentService.preview(student)
        revokeUrl(get().previewPdfUrl)
        revokeUrl(get().signedPdfUrl)
        set({ previewPdfUrl: nextUrl, signedPdfUrl: null, dirty: false })
      },
      sign: async (student, signatureDataUrl) => {
        const nextUrl = await documentService.sign(student, dataUrlToBlob(signatureDataUrl))
        revokeUrl(get().signedPdfUrl)
        set({ signedPdfUrl: nextUrl })
      },
    }),
    {
      name: 'student-form-storage',
      partialize: (state) => ({
        student: state.student,
        signMode: state.signMode,
      }),
      // Rehydrate only student and signMode so any stale signatureDataUrl in localStorage is ignored
      merge: (persisted, current) => {
        const saved = persisted as Partial<Pick<MainStore, 'student' | 'signMode'>> | undefined
        return {
          ...current,
          student: saved?.student ?? current.student,
          signMode: saved?.signMode ?? current.signMode,
        }
      },
    },
  ),
)
