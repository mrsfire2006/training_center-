import { createAuthClient } from 'better-auth/client'
import { electronClient } from '@better-auth/electron/client'
import { storage } from '@better-auth/electron/storage'

export const authClient = createAuthClient({
  baseURL: 'http://localhost:3000',
  plugins: [
    electronClient({
      signInURL: 'http://localhost:3000/login',
      protocol: {
        scheme: 'com.ofuq.academy'
      },
      storage: storage()
    })
  ]
})
