<script lang="ts">
  type Variant = 'error' | 'success' | 'warning' | 'info'

  type Props = {
    message?: string | null
    variant?: Variant
  }

  let { message = '', variant = 'error' }: Props = $props()

  const variantClasses: Record<Variant, string> = {
    error: 'border-red-700 bg-red-50 text-red-800',
    success: 'border-green-700 bg-green-50 text-green-800',
    warning: 'border-amber-600 bg-amber-50 text-amber-800',
    info: 'border-blue-700 bg-blue-50 text-blue-800'
  }
</script>

{#if message}
  <p
    role={variant === 'success' || variant === 'info' ? 'status' : 'alert'}
    class={`border-l-2 px-3 py-2 text-[11px] ${variantClasses[variant]}`}
  >
    {message}
  </p>
{/if}
