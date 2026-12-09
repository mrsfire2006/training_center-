<script lang="ts">
  import { onMount } from 'svelte'
  import { navigate, p } from '../../../../../.router/router'
  let loading = $state(true)
  let isSigningOut = $state(false)

  let session = $state<{ user: { name: string; email: string } } | null>(null)
  let error = $state<string | null>(null)

  onMount(async () => {
    try {
      session = await window.auth.getSession()
    } catch (err) {
      error = 'Failed to check authentication'
      console.error(err)
    } finally {
      loading = false
    }
  })

  async function handleSignOut() {
    if (isSigningOut) return

    isSigningOut = true
    error = null

    try {
      const result = await window.auth.signOut()

      if (!result.success) {
        error = result.message || 'Failed to sign out'
        return
      }

      session = null
      await navigate('/auth/login')
    } catch (err) {
      error = 'Failed to sign out'
      console.error(err)
    } finally {
      isSigningOut = false
    }
  }
</script>

{#if loading}
  <p>Checking session...</p>
{:else if error && !session}
  <p>{error}</p>
{:else if session}
  <h1>Welcome {session.user.name}</h1>
  <p>{session.user.email}</p>

  <button onclick={handleSignOut} disabled={isSigningOut}>
    {isSigningOut ? 'Signing out...' : 'Sign out'}
  </button>

  {#if error}
    <p>{error}</p>
  {/if}
{:else}
  <h1>No active session</h1>
  <a href={p('/auth/login')}>Login</a>
  <p>Please login to continue.</p>
{/if}
