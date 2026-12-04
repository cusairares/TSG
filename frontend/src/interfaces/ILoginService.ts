import type { AdminCredentials } from '../types/admin.ts'

export interface ILoginService {
  login(credentials: AdminCredentials): Promise<{ ok: boolean }>
}
