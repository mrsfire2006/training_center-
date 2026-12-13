import Bonjour from 'bonjour-service'

const DISCOVERY_TIMEOUT = 10_000

function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split('.')

  if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part))) {
    return false
  }

  const [a, b, c, d] = parts.map(Number)

  if ([a, b, c, d].some((part) => part > 255)) {
    return false
  }

  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

function findServer(): Promise<string> {
  return new Promise((resolve, reject) => {
    const bonjour = new Bonjour()

    let settled = false

    const browser = bonjour.find({
      type: 'training-center',
      protocol: 'tcp'
    })

    const timeout = setTimeout(() => {
      if (settled) return

      settled = true

      browser.stop()
      bonjour.destroy()

      reject(new Error('Training Center server not found'))
    }, DISCOVERY_TIMEOUT)

    browser.on('up', (service) => {
      if (settled || !service.port) return

      const address = service.addresses?.find(isPrivateIPv4)

      if (!address) return

      settled = true

      clearTimeout(timeout)
      browser.stop()
      bonjour.destroy()

      resolve(`http://${address}:${service.port}`)
    })
  })
}

let cachedServerUrl: string | null = null
let discoveryPromise: Promise<string> | null = null

export function discoverServer(): Promise<string> {
  if (cachedServerUrl) {
    return Promise.resolve(cachedServerUrl)
  }

  discoveryPromise ??= findServer()
    .then((url) => {
      cachedServerUrl = url
      return url
    })
    .catch((error: unknown) => {
      discoveryPromise = null
      throw error
    })

  return discoveryPromise
}
