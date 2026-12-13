let apiBaseUrl: string | null = null

export async function initializeApi(): Promise<void> {
  apiBaseUrl = await window.api.getApiUrl()
  // console.log(apiBaseUrl)
  if (!apiBaseUrl) {
    throw new Error('Training Center server not found')
  }
}

export function getApiUrl(): string {
  if (!apiBaseUrl) {
    throw new Error('API has not been initialized')
  }

  return apiBaseUrl
}
