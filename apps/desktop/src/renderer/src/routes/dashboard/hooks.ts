import type { Hooks } from 'sv-router'
import { navigate } from 'sv-router/generated'

const hooks = {
  async beforeLoad() {
    const session = await window.auth.getSession()

    if (!session?.user) {
      throw navigate('/auth/login')
    }
  }
} satisfies Hooks

export default hooks
