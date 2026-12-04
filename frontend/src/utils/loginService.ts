import type { ILoginService } from '../interfaces/ILoginService.ts'
import type { AdminCredentials } from '../types/admin.ts'

export class LoginService implements ILoginService {
  private readonly baseUrl: string

  constructor(baseUrl: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000') {
    this.baseUrl = baseUrl
  }

  async login(credentials: AdminCredentials): Promise<{ ok: boolean }> {
    const response = await fetch(`${this.baseUrl}/api/v1/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      throw new Error(`Login request failed with status ${response.status}`)
    }

    return (await response.json()) as { ok: boolean }
  }
}

export const loginService: ILoginService = new LoginService()
