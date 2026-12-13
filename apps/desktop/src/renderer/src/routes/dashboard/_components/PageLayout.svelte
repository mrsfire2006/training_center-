<script lang="ts">
  import { ChevronLeft, ChevronRight } from '@lucide/svelte'

  import type { Snippet } from 'svelte'

  import KPICard from '$lib/components/shared/KPICard.svelte'
  import * as Pagination from '$lib/components/ui/pagination/index'

  import type { KPIS } from '$lib/constants/kpis'

  type HeadingProps = {
    eyebrow?: string
    title: string
    description?: string
  }

  type PaginationProps = {
    page: number
    pageSize: number
    total: number
    onchange: (page: number) => void
  }

  type Props = {
    heading: HeadingProps
    actions?: Snippet
    kpis?: KPIS[]
    filters?: Snippet
    table: Snippet
    pagination?: PaginationProps
  }

  let { heading, actions, kpis = [], filters, table, pagination }: Props = $props()
</script>

<div class="page-shell">
  <!-- Heading -->
  <section class="page-heading">
    <div>
      {#if heading.eyebrow}
        <div class="page-eyebrow">
          {heading.eyebrow}
        </div>
      {/if}

      <h1 class="page-title">
        {heading.title}
      </h1>

      {#if heading.description}
        <p class="page-description">
          {heading.description}
        </p>
      {/if}
    </div>

    {#if actions}
      <div class="flex flex-wrap gap-2">
        {@render actions()}
      </div>
    {/if}
  </section>

  <!-- KPIs -->
  {#if kpis.length > 0}
    <section class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {#each kpis as item (item.route)}
        <KPICard {item} />
      {/each}
    </section>
  {/if}

  <!-- Table Section -->
  <section class="panel overflow-hidden">
    <!-- Filters -->
    {#if filters}
      <div class="border-b border-border p-4 sm:p-5">
        {@render filters()}
      </div>
    {/if}

    <!-- Table -->
    {@render table()}

    <!-- Pagination -->
    {#if pagination && pagination.total > pagination.pageSize}
      <div
        dir="rtl"
        class="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <!-- Pagination Info -->
        <p class="text-xs text-muted-foreground">
          عرض
          <span class="font-semibold text-foreground">
            {(pagination.page - 1) * pagination.pageSize + 1}
          </span>
          إلى
          <span class="font-semibold text-foreground">
            {Math.min(pagination.page * pagination.pageSize, pagination.total)}
          </span>
          من أصل
          <span class="font-semibold text-foreground">{pagination.total}</span>
          سجل
        </p>

        <!-- Pagination Controls -->
        <Pagination.Root
          dir="rtl"
          count={pagination.total}
          perPage={pagination.pageSize}
          page={pagination.page}
          onPageChange={pagination.onchange}
          class="mx-0 w-auto"
        >
          {#snippet children({ pages, currentPage })}
            <Pagination.Content class="flex items-center gap-1.5">
              <!-- السابق: على اليمين في RTL، السهم يشير لليمين -->
              <Pagination.Item>
                <Pagination.PrevButton
                  class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 text-xs text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50"
                >
                  <ChevronRight class="size-3.5" />
                  <span>السابق</span>
                </Pagination.PrevButton>
              </Pagination.Item>

              {#each pages as page (page.key)}
                {#if page.type === 'ellipsis'}
                  <Pagination.Item>
                    <span class="flex size-8 items-center justify-center text-muted-foreground">
                      …
                    </span>
                  </Pagination.Item>
                {:else}
                  <Pagination.Item>
                    <Pagination.Link
                      {page}
                      isActive={currentPage === page.value}
                      aria-label={`الصفحة ${page.value}`}
                      class={[
                        'inline-flex size-8 items-center justify-center rounded-lg border text-xs transition-colors',
                        currentPage === page.value
                          ? 'border-emerald-500 bg-emerald-500 font-bold text-white hover:bg-emerald-600'
                          : 'border-border bg-transparent text-foreground hover:bg-accent'
                      ]}
                    >
                      {page.value}
                    </Pagination.Link>
                  </Pagination.Item>
                {/if}
              {/each}

              <!-- التالي: على اليسار في RTL، السهم يشير لليسار -->
              <Pagination.Item>
                <Pagination.NextButton
                  class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 text-xs text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50"
                >
                  <span>التالي</span>
                  <ChevronLeft class="size-3.5" />
                </Pagination.NextButton>
              </Pagination.Item>
            </Pagination.Content>
          {/snippet}
        </Pagination.Root>
      </div>
    {/if}
  </section>
</div>
