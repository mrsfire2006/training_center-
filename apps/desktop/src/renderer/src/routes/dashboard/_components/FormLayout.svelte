<script lang="ts">
  import * as Dialog from '$lib/components/ui/dialog/index.js'
  import Button from '$lib/components/ui/button/button.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    open: boolean
    title: string
    subtitle?: string

    submitLabel?: string
    cancelLabel?: string
    isSubmitting?: boolean
    trigger?: Snippet
    onClose: () => void
    onSubmit: (event: SubmitEvent) => void

    children: Snippet
  }

  let {
    open = $bindable(),
    title,
    subtitle,
    submitLabel = 'حفظ',
    cancelLabel = 'إلغاء',
    isSubmitting = false,
    trigger,
    onClose,
    onSubmit,
    children
  }: Props = $props()

  function handleOpenChange(value: boolean) {
    if (value) {
      open = true
    } else {
      handleClose()
    }
  }

  function handleClose() {
    open = false
    onClose()
  }
</script>

<Dialog.Root {open} onOpenChange={handleOpenChange}>
  {#if trigger}
    <Dialog.Trigger>
      {@render trigger()}
    </Dialog.Trigger>
  {/if}

  <Dialog.Content class="max-h-[85vh] overflow-y-auto sm:max-w-150">
    <Dialog.Header class="text-right">
      <Dialog.Title>{title}</Dialog.Title>

      {#if subtitle}
        <Dialog.Description>
          {subtitle}
        </Dialog.Description>
      {/if}
    </Dialog.Header>

    <form onsubmit={onSubmit} class="space-y-5">
      {@render children()}

      <Dialog.Footer class="flex-row-reverse gap-2">
        <Button type="button" variant="destructive" onclick={onClose} disabled={isSubmitting}>
          {cancelLabel}
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'جارٍ الحفظ...' : submitLabel}
        </Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
