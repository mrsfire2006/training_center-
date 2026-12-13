import { userStore } from '$lib/stores/user.store.svelte'
import type { Hooks } from 'sv-router'
import { navigate } from 'sv-router/generated'

const hooks = {
  async beforeLoad() {
    const session = await window.auth.getSession()

    if (!session?.user) {
      Object.assign(userStore, {
        id: '',
        fullName: '',
        email: ''
      })
      throw navigate('/auth/login')
    }
    Object.assign(userStore, {
      id: session.user.id,
      email: session.user.email,
      fullName: session.user.name
    })
  }
} satisfies Hooks

export default hooks
