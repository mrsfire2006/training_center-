<script lang="ts">
  import type { KPIS } from '$lib/constants/kpis'
  import { ChevronLeft } from '@lucide/svelte'

  import { navigate } from 'sv-router/generated'

  type Props = {
    item: KPIS
    anchor?: boolean
  }
  const { item, anchor = false }: Props = $props()
</script>

<button
  type="button"
  onclick={() => {
    if (anchor) {
      navigate(item.route)
      // onNavigate(item.route)
    }
  }}
  class="group rounded-2xl border border-border bg-card p-5 text-right shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
>
  <div class="flex items-center justify-between gap-3">
    <span class="text-[11px] font-bold text-muted-foreground">{item.label}</span>

    <span
      class={`flex h-10 w-10 items-center justify-center rounded-xl transition group-hover:scale-105 ${
        item.tone === 'mint'
          ? 'bg-accent text-accent-foreground'
          : item.tone === 'blue'
            ? 'bg-info/10 text-info'
            : item.tone === 'amber'
              ? 'bg-warning/10 text-warning'
              : 'bg-secondary text-secondary-foreground'
      }`}
    >
      {#if item.icon === 'users'}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          class="h-[19px] w-[19px]"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      {:else if item.icon === 'bookOpen'}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          class="h-[19px] w-[19px]"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M12 7v14m0-14C9.5 5 6.5 4.5 2 5v13c4.5-.5 7.5 0 10 3m0-14c2.5-2 5.5-2.5 10-2v13c-4.5-.5-7.5 0-10 3"
          />
        </svg>
      {:else if item.icon === 'ticket'}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          class="h-[19px] w-[19px]"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M2 9a3 3 0 0 0 0 6v3h20v-3a3 3 0 0 1 0-6V6H2z" />
          <path d="M13 6v2m0 3v2m0 3v2" />
        </svg>
      {:else}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          class="h-[19px] w-[19px]"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20m-5 5h1" />
        </svg>
      {/if}
    </span>
  </div>

  <div class="mt-5 text-[25px] font-extrabold tracking-tight text-foreground tabular-nums">
    {item.value}
  </div>

  <div class="mt-2 flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
    <span>{item.note}</span>
    {#if anchor}
      <ChevronLeft
        aria-hidden="true"
        class="h-[13px] w-[13px] shrink-0 translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
        strokeWidth={2}
      />
    {/if}
  </div>
</button>
