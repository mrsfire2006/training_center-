<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Sidebar from '$lib/components/ui/sidebar/index.js'
  import AppSidebar from '$lib/components/layout/AppSidebar.svelte'
  import Navbar from '$lib/components/layout/Navbar.svelte'

  let { children }: { children: Snippet } = $props()
</script>

<Sidebar.Provider style="--sidebar-width: 276px; --sidebar-width-icon: 88px;">
  <AppSidebar />

  <Sidebar.Inset class="min-w-0 flex-1">
    <div class="flex min-h-svh flex-col">
      <Navbar />

      <main class="min-w-0 flex-1 p-4 md:p-6">
        {@render children()}
      </main>
      <footer
        class="border-t border-border/80 px-6 py-4 text-center text-[10px] font-medium text-muted-foreground/75"
      >
        مركز تدريب علوم الحاسب الآلي وتكنولوجيا المعلومات واللغات
      </footer>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
