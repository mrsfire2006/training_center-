<script lang="ts" module>
  import type { Snippet } from 'svelte'
  import { Inbox } from '@lucide/svelte'

  export interface DataTableColumn<T> {
    id: string
    header: string
    /** تصميم مخصص للخلية. لو مش موجود بيستخدم value. */
    cell?: Snippet<[T]>
    /** قيمة نصية بسيطة. */
    value?: (row: T) => string | number | null | undefined
    headClass?: string
    cellClass?: string
  }

  export interface DataTableProps<T> {
    data: T[]
    columns: DataTableColumn<T>[]
    rowKey: (row: T) => string | number
    isLoading?: boolean
    errorMessage?: string | null
    skeletonRows?: number
    errorTitle?: string
    emptyTitle?: string
    emptyDescription?: string
    emptyIcon?: typeof Inbox
    actionsHeader?: string
    minWidth?: string
    onretry?: () => void
    actions?: Snippet<[T]>
  }
</script>

<script lang="ts" generics="T">
  import * as Table from '$lib/components/ui/table/index.js'
  import Button from '$lib/components/ui/button/button.svelte'

  let {
    data,
    columns,
    rowKey,
    isLoading = false,
    errorMessage = null,
    skeletonRows = 6,
    errorTitle = 'تعذر تحميل البيانات',
    emptyTitle = 'لا توجد نتائج',
    emptyDescription = 'غيّر معايير البحث أو أضف عنصرًا جديدًا.',
    emptyIcon: EmptyIcon = Inbox,
    actionsHeader = 'الإجراءات',
    minWidth = 'min-w-212.5',
    onretry,
    actions
  }: DataTableProps<T> = $props()
</script>

{#if isLoading}
  <!-- Loading: skeleton rows -->
  <div class="divide-y divide-border/60" aria-busy="true" aria-live="polite">
    {#each { length: skeletonRows }, index (index)}
      <div class="flex animate-pulse items-center gap-4 px-6 py-4">
        <div class="size-10 shrink-0 rounded-full bg-muted"></div>

        <div class="flex-1 space-y-2">
          <div class="h-3 w-40 rounded-full bg-muted"></div>
          <div class="h-2.5 w-16 rounded-full bg-muted/70"></div>
        </div>

        <div class="hidden h-3 w-28 rounded-full bg-muted sm:block"></div>
        <div class="hidden h-3 w-20 rounded-full bg-muted md:block"></div>
        <div class="h-6 w-16 rounded-full bg-muted"></div>
      </div>
    {/each}
  </div>
{:else if errorMessage}
  <!-- Error -->
  <div class="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
    <div
      class="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-lg font-bold text-destructive"
    >
      !
    </div>

    <div class="space-y-1">
      <h3 class="text-sm font-semibold text-foreground">{errorTitle}</h3>
      <p class="text-sm text-muted-foreground">{errorMessage}</p>
    </div>

    {#if onretry}
      <Button variant="outline" size="sm" onclick={onretry}>إعادة المحاولة</Button>
    {/if}
  </div>
{:else if data.length === 0}
  <!-- Empty -->
  <div class="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
    <div
      class="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground"
    >
      <EmptyIcon class="size-6" />
    </div>

    <div class="space-y-1">
      <h3 class="text-sm font-semibold text-foreground">{emptyTitle}</h3>
      <p class="text-sm text-muted-foreground">{emptyDescription}</p>
    </div>
  </div>
{:else}
  <div class="overflow-x-auto">
    <Table.Root class={minWidth}>
      <Table.Header>
        <Table.Row class="border-b border-border/60 bg-muted/30 hover:bg-muted/30">
          {#each columns as column, index (column.id)}
            <Table.Head
              class={[
                'h-11 px-4 text-start text-xs font-semibold text-muted-foreground',
                index === 0 && 'px-6',
                column.headClass
              ]}
            >
              {column.header}
            </Table.Head>
          {/each}

          {#if actions}
            <Table.Head class="h-11 px-6 text-end text-xs font-semibold text-muted-foreground">
              {actionsHeader}
            </Table.Head>
          {/if}
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {#each data as row (rowKey(row))}
          <Table.Row
            class="group border-b border-border/50 transition-colors last:border-0 hover:bg-muted/40"
          >
            {#each columns as column, index (column.id)}
              <Table.Cell
                class={[
                  'px-4 py-4 text-sm text-muted-foreground',
                  index === 0 && 'px-6',
                  column.cellClass
                ]}
              >
                {#if column.cell}
                  {@render column.cell(row)}
                {:else}
                  {column.value?.(row) ?? '—'}
                {/if}
              </Table.Cell>
            {/each}

            {#if actions}
              <Table.Cell class="px-6 py-4">
                <div
                  class="flex items-center justify-end gap-1 opacity-70 transition-opacity group-hover:opacity-100"
                >
                  {@render actions(row)}
                </div>
              </Table.Cell>
            {/if}
          </Table.Row>
        {/each}
      </Table.Body>
    </Table.Root>
  </div>
{/if}
