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
      <!-- <header
        class="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-card px-4 md:px-6"
      >
        <Sidebar.Trigger class="rounded-lg border border-border lg:hidden" />

        <div>
          <h1 class="text-sm font-bold text-foreground">لوحة الإدارة</h1>

          <p class="text-xs text-muted-foreground">إدارة عمليات مركز أُفُق للتدريب</p>
        </div>
      </header> -->
      <Navbar />

      <main class="min-w-0 flex-1 p-4 md:p-6">
        {@render children()}
      </main>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
