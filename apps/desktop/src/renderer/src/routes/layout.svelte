<script lang="ts">
  import { initializeApi } from '$lib/api'
  import { onMount, type Snippet } from 'svelte'
  onMount(async () => {
    try {
      await initializeApi()
      console.log('API initialized')
    } catch (error) {
      console.error(error)
    }
  })

  let { children }: { children: Snippet } = $props()
</script>

{@render children()}
