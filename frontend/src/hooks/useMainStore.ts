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
  signatureBlob: Blob | null
  signMode: SignMode
  setDirty: (dirty: boolean) => void
  setStudent: (student: Student | null) => void
  setSignatureBlob: (signatureBlob: Blob | null) => void
  setSignMode: (signMode: SignMode) => void
  preview: (student: Student) => Promise<void>
  sign: (student: Student, signature: Blob) => Promise<void>
}

function revokeUrl(url: string | null): void {
  if (url) {
    URL.revokeObjectURL(url)
  }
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
      signatureBlob: null,
      signMode: SignMode.IMAGE,
      setDirty: (dirty) => set({ dirty }),
      setStudent: (student) => set({ student }),
      setSignatureBlob: (signatureBlob) => set({ signatureBlob }),
      setSignMode: (signMode) => {
        if (get().signMode === signMode) {
          return
        }
        set({ signMode, signatureBlob: null })
      },
      preview: async (student) => {
        const nextUrl = await documentService.preview(student)
        revokeUrl(get().previewPdfUrl)
        revokeUrl(get().signedPdfUrl)
        set({ previewPdfUrl: nextUrl, signedPdfUrl: null, dirty: false })
      },
      sign: async (student, signature) => {
        const nextUrl = await documentService.sign(student, signature)
        revokeUrl(get().signedPdfUrl)
        set({ signedPdfUrl: nextUrl })
      },
    }),
    {
      name: 'student-form-storage',
      partialize: (state) => ({ student: state.student }),
    },
  ),
)
