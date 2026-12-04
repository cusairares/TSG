import { create } from 'zustand'
import type { AdminCredentials } from '../types/admin.ts'
import { loginService } from '../utils/loginService.ts'

type AdminStore = {
  isAuthenticated: boolean
  login: (credentials: AdminCredentials) => Promise<boolean>
  logout: () => void
}

export const useAdminStore = create<AdminStore>()((set) => ({
  isAuthenticated: false,
  login: async (credentials) => {
    const { ok } = await loginService.login(credentials)
    if (ok) {
      set({ isAuthenticated: true })
    }
    return ok
  },
  logout: () => set({ isAuthenticated: false }),
}))
