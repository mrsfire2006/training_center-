<script lang="ts">
  import { User, IdCard, House, Briefcase, MapPin, Mars, Venus, CircleAlert } from '@lucide/svelte'

  import FormLayout from '../../_components/FormLayout.svelte'

  import { updateStudentSchema, type ReadStudent } from '@training-center/shared'

  import type { Snippet } from 'svelte'

  import Input from '$lib/components/ui/input/input.svelte'
  import Textarea from '$lib/components/ui/textarea/textarea.svelte'
  import * as Label from '$lib/components/ui/label/index.js'

  interface Props {
    student: ReadStudent
    open?: boolean
    trigger?: Snippet
    onClose?: () => void
    onUpdated?: () => void | Promise<void>
  }

  let { student, open = $bindable(false), trigger, onClose, onUpdated }: Props = $props()

  // Form state
  let name = $state('')
  let nid = $state('')
  let address = $state('')
  let phoneHome = $state('')
  let phoneWork = $state('')
  let gender = $state<'male' | 'female'>('male')

  // Request state
  let isSubmitting = $state(false)
  let errorMessage = $state<string | null>(null)

  const genders = [
    { value: 'male', label: 'ذكر', icon: Mars },
    { value: 'female', label: 'أنثى', icon: Venus }
  ] as const

  // Shared styles
  const cardClass = 'rounded-2xl border bg-card p-5 shadow-xs'
  const labelClass = 'text-[13px] font-semibold text-foreground/80'

  const groupClass =
    'group flex h-11 items-stretch overflow-hidden rounded-xl border border-input bg-card transition-all ' +
    'hover:border-primary/40 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 ' +
    'has-[:disabled]:opacity-60'

  const slotClass =
    'flex w-11 shrink-0 items-center justify-center border-e border-input/70 bg-muted/50 ' +
    'text-muted-foreground transition-colors group-focus-within:bg-primary/10 group-focus-within:text-primary'

  const bareInput =
    'h-full flex-1 rounded-none border-0 bg-transparent px-3.5 text-sm shadow-none ' +
    'placeholder:text-muted-foreground/60 focus-visible:ring-0 dark:bg-transparent'

  // Populate form when opened or student changes
  $effect(() => {
    if (!open) return

    name = student.name
    nid = student.nid
    address = student.address ?? ''
    phoneHome = student.phoneHome ?? ''
    phoneWork = student.phoneWork ?? ''
    gender = student.gender

    errorMessage = null
  })

  function handleClose() {
    open = false
    onClose?.()
  }

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    if (isSubmitting) return

    errorMessage = null

    // Validate form data
    const validation = updateStudentSchema.safeParse({
      name,
      nid,
      address: address.trim() || null,
      phoneHome: phoneHome.trim() || null,
      phoneWork: phoneWork.trim() || null,
      gender
    })

    if (!validation.success) {
      errorMessage = 'يرجى مراجعة البيانات المدخلة والتأكد من صحتها.'
      return
    }

    isSubmitting = true

    try {
      const result = await window.api.apiFetch<unknown>(`/api/students/${student.id}`, {
        method: 'PATCH',
        body: validation.data
      })

      if (!result.success) {
        errorMessage = 'تعذر تعديل بيانات المتدرب. حاول مرة أخرى.'
        return
      }

      await onUpdated?.()
      handleClose()
    } catch (error) {
      console.error('Failed to update student:', error)
      errorMessage = 'حدث خطأ أثناء تعديل بيانات المتدرب.'
    } finally {
      isSubmitting = false
    }
  }
</script>

<FormLayout
  bind:open
  title={`تعديل بيانات المتدرب (${student.id})`}
  subtitle="يمكنك تحديث البيانات الشخصية وبيانات التواصل الخاصة بالمتدرب."
  submitLabel="حفظ التعديلات"
  {isSubmitting}
  {trigger}
  onClose={handleClose}
  onSubmit={handleSubmit}
>
  {#if errorMessage}
    <div
      class="flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-[13px] font-medium text-destructive"
      role="alert"
    >
      <CircleAlert class="mt-0.5 size-4 shrink-0" />
      <span>{errorMessage}</span>
    </div>
  {/if}

  <!-- ───────── Personal info ───────── -->
  <section class={cardClass}>
    <div class="mb-5 flex items-center gap-2.5">
      <span
        class="flex size-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground"
      >
        1
      </span>
      <h3 class="text-sm font-extrabold text-foreground">البيانات الشخصية</h3>
    </div>

    <div class="space-y-4">
      <!-- Name -->
      <div class="space-y-2">
        <Label.Root for={`student-name-${student.id}`} class={labelClass}>
          الاسم الكامل <span class="text-destructive">*</span>
        </Label.Root>

        <div class={groupClass}>
          <span class={slotClass}><User class="size-4.5" /></span>
          <Input
            id={`student-name-${student.id}`}
            bind:value={name}
            placeholder="مثال: أحمد محمد علي"
            disabled={isSubmitting}
            maxlength={255}
            class={bareInput}
          />
        </div>
      </div>

      <!-- National ID -->
      <div class="space-y-2">
        <Label.Root for={`student-nid-${student.id}`} class={labelClass}>
          الرقم القومي <span class="text-destructive">*</span>
        </Label.Root>

        <div class={groupClass}>
          <span class={slotClass}><IdCard class="size-4.5" /></span>
          <Input
            id={`student-nid-${student.id}`}
            bind:value={nid}
            placeholder="أدخل الرقم القومي"
            dir="ltr"
            disabled={isSubmitting}
            maxlength={255}
            class="{bareInput} text-end tracking-widest"
          />
        </div>
      </div>

      <!-- Gender -->
      <div class="space-y-2">
        <span class={labelClass}>النوع <span class="text-destructive">*</span></span>

        <div
          role="radiogroup"
          aria-label="النوع"
          class="grid grid-cols-2 gap-1 rounded-xl border border-input bg-muted/60 p-1"
        >
          {#each genders as g (g.value)}
            {@const active = gender === g.value}
            <button
              type="button"
              role="radio"
              aria-checked={active}
              disabled={isSubmitting}
              onclick={() => (gender = g.value)}
              class="flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all focus-visible:ring-4 focus-visible:ring-primary/10 focus-visible:outline-none disabled:opacity-60 {active
                ? 'bg-card text-primary shadow-sm ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground'}"
            >
              <g.icon class="size-4" />
              <span>{g.label}</span>
            </button>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <!-- ───────── Contact info ───────── -->
  <section class={cardClass}>
    <div class="mb-5 flex items-center gap-2.5">
      <span
        class="flex size-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground"
      >
        2
      </span>
      <h3 class="text-sm font-extrabold text-foreground">بيانات التواصل</h3>
      <span class="text-[11px] font-medium text-muted-foreground">(اختياري)</span>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <!-- Home Phone -->
      <div class="space-y-2">
        <Label.Root for={`student-phone-home-${student.id}`} class={labelClass}>
          هاتف المنزل
        </Label.Root>

        <div class={groupClass}>
          <span class={slotClass}><House class="size-4.5" /></span>
          <Input
            id={`student-phone-home-${student.id}`}
            bind:value={phoneHome}
            placeholder="رقم هاتف المنزل"
            dir="ltr"
            disabled={isSubmitting}
            class="{bareInput} text-end"
          />
        </div>
      </div>

      <!-- Work Phone -->
      <div class="space-y-2">
        <Label.Root for={`student-phone-work-${student.id}`} class={labelClass}>
          هاتف العمل
        </Label.Root>

        <div class={groupClass}>
          <span class={slotClass}><Briefcase class="size-4.5" /></span>
          <Input
            id={`student-phone-work-${student.id}`}
            bind:value={phoneWork}
            placeholder="رقم هاتف العمل"
            dir="ltr"
            disabled={isSubmitting}
            class="{bareInput} text-end"
          />
        </div>
      </div>

      <!-- Address -->
      <div class="space-y-2 sm:col-span-2">
        <Label.Root for={`student-address-${student.id}`} class={labelClass}>العنوان</Label.Root>

        <div class="{groupClass} h-auto">
          <span class="{slotClass} items-start pt-3.5"><MapPin class="size-4.5" /></span>
          <Textarea
            id={`student-address-${student.id}`}
            bind:value={address}
            placeholder="عنوان المتدرب..."
            rows={3}
            disabled={isSubmitting}
            class="min-h-24 flex-1 resize-none rounded-none border-0 bg-transparent px-3.5 py-3 text-sm shadow-none placeholder:text-muted-foreground/60 focus-visible:ring-0 dark:bg-transparent"
          />
        </div>
      </div>
    </div>
  </section>
</FormLayout>
