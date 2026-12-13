import type { Permission, Result } from '@training-center/shared'

export {}

declare global {
  interface Window {
    api: {
      getApiUrl: () => Promise<string | null>
      apiFetch: <T = unknown>(path: string, options?: ApiFetchOptions) => Promise<Result<T>>
      exportStudents: (csv: string) => Promise<{
        success: boolean
        canceled?: boolean
      }>
    }
    auth: {
      getSession: () => Promise<{
        user: {
          id: string
          name: string
          email: string
          emailVerified: boolean
          image?: string | null
          permissions: Permission[]
        }

        session: {
          id: string
          userId: string
          expiresAt: Date
          token: string
        }
      } | null>

      signIn: (data: { email: string; password: string; rememberMe?: boolean }) => Promise<{
        error: {
          message?: string
        } | null
      }>

      signUp: (data: { name: string; email: string; password: string }) => Promise<{
        error: {
          message?: string
        } | null
      }>

      signOut: () => Promise<{
        success: boolean
        message?: string
      }>
    }
  }
}
