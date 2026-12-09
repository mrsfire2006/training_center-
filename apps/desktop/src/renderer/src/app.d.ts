export {}

declare global {
  interface Window {
    auth: {
      getSession: () => Promise<{
        user: {
          name: string
          email: string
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
