import { createAuthClient } from 'better-auth/client'
import { electronClient } from '@better-auth/electron/client'
import { storage } from '@better-auth/electron/storage'
import { customSessionClient } from 'better-auth/client/plugins'

import { discoverServer } from './server-discovery'

const DEFAULT_BASE_URL = 'http://127.0.0.1:3000'

const dynamicFetch: typeof fetch = async (input, init) => {
  const discoveredUrl = new URL(await discoverServer())

  // Preserve the original request method, headers, body and other options.
  const originalRequest = new Request(input, init)

  // Preserve the endpoint path and query, changing only the server origin.
  const targetUrl = new URL(originalRequest.url)

  targetUrl.protocol = discoveredUrl.protocol
  targetUrl.host = discoveredUrl.host

  return fetch(new Request(targetUrl, originalRequest))
}

export const authClient = createAuthClient({
  baseURL: DEFAULT_BASE_URL,

  fetchOptions: {
    customFetchImpl: dynamicFetch
  },

  plugins: [
    electronClient({
      signInURL: `${DEFAULT_BASE_URL}/login`,
      protocol: {
        scheme: 'com.ofuq.academy'
      },
      storage: storage()
    }),

    customSessionClient()
  ]
})
