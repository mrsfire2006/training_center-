<script lang="ts">
  import {
    Plus,
    User,
    UserRound,
    IdCard,
    House,
    Briefcase,
    MapPin,
    Phone,
    Mars,
    Venus,
    CircleAlert
  } from '@lucide/svelte'

  import Button from '$lib/components/ui/button/button.svelte'

  import FormLayout from '../../_components/FormLayout.svelte'

  import { createStudentSchema, type ReadStudent } from '@training-center/shared'

  import Input from '$lib/components/ui/input/input.svelte'
  import Textarea from '$lib/components/ui/textarea/textarea.svelte'
  import * as Label from '$lib/components/ui/label/index.js'
  import * as RadioGroup from '$lib/components/ui/radio-group/index.js'

  interface Props {
    open?: boolean
    onClose?: () => void
    onCreated?: () => void | Promise<void>
  }

  let { open = $bindable(false), onClose, onCreated }: Props = $props()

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

  // Shared styles
  const labelClass = 'text-[13px] font-semibold text-foreground/85'

  const fieldClass =
    'border-input bg-card shadow-xs transition-all placeholder:text-muted-foreground/70 ' +
    'hover:border-primary/40 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10'

  const inputClass = `h-11 rounded-xl ${fieldClass}`

  const iconClass =
    'pointer-events-none absolute inset-s-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 ' +
    'text-muted-foreground/70 transition-colors group-focus-within:text-primary'

  const optionClass =
    'group flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-card px-4 py-3 ' +
    'text-sm font-semibold text-foreground/80 shadow-xs transition-all hover:border-primary/40 ' +
    'has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 ' +
    'has-[[data-state=checked]]:text-primary has-[[data-state=checked]]:ring-4 has-[[data-state=checked]]:ring-primary/10'

  // Reset form when opened
  $effect(() => {
    if (!open) return

    name = ''
    nid = ''
    address = ''
    phoneHome = ''
    phoneWork = ''
    gender = 'male'

    errorMessage = null
  })

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    if (isSubmitting) return

    errorMessage = null

    // Validate form data
    const validation = createStudentSchema.safeParse({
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
      const result = await window.api.apiFetch<ReadStudent>('/api/students', {
        method: 'POST',
        body: validation.data
      })

      if (!result.success) {
        errorMessage = 'تعذر إضافة المتدرب. حاول مرة أخرى.'
        return
      }

      await onCreated?.()
      handleClose()
    } catch (error) {
      console.error('Failed to create student:', error)
      errorMessage = 'حدث خطأ أثناء إضافة المتدرب.'
    } finally {
      isSubmitting = false
    }
  }

  function handleClose() {
    open = false
    onClose?.()
  }
</script>

<FormLayout
  bind:open
  title="إضافة متدرب جديد"
  subtitle="أدخل البيانات الشخصية وبيانات التواصل الخاصة بالمتدرب."
  submitLabel="إضافة المتدرب"
  {isSubmitting}
  onClose={handleClose}
  onSubmit={handleSubmit}
>
  {#snippet trigger()}
    <Button class="gap-2 rounded-xl px-5 shadow-sm">
      <Plus class="h-4 w-4" />
      <span>إضافة متدرب</span>
    </Button>
  {/snippet}

  {#if errorMessage}
    <div
      class="mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-[13px] font-medium text-destructive"
      role="alert"
    >
      <CircleAlert class="mt-0.5 h-4 w-4 shrink-0" />
      <span>{errorMessage}</span>
    </div>
  {/if}

  <div class="space-y-8">
    <!-- ───────── Personal info ───────── -->
    <section class="space-y-5">
      <div class="flex items-center gap-3">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"
        >
          <UserRound class="h-4 w-4" />
        </span>
        <h3 class="text-sm font-bold text-foreground">البيانات الشخصية</h3>
        <div class="h-px flex-1 bg-border"></div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <!-- Name -->
        <div class="space-y-2 sm:col-span-2">
          <Label.Root for="student-name" class={labelClass}>
            الاسم الكامل <span class="text-destructive">*</span>
          </Label.Root>

          <div class="group relative">
            <User class={iconClass} />
            <Input
              id="student-name"
              bind:value={name}
              placeholder="مثال: أحمد محمد علي"
              disabled={isSubmitting}
              maxlength={255}
              class="{inputClass} ps-11"
            />
          </div>
        </div>

        <!-- National ID -->
        <div class="space-y-2 sm:col-span-2">
          <Label.Root for="student-nid" class={labelClass}>
            الرقم القومي <span class="text-destructive">*</span>
          </Label.Root>

          <div class="group relative">
            <IdCard class={iconClass} />
            <Input
              id="student-nid"
              bind:value={nid}
              placeholder="أدخل الرقم القومي"
              dir="ltr"
              disabled={isSubmitting}
              maxlength={255}
              class="{inputClass} pe-11 text-end tracking-widest"
            />
          </div>
        </div>

        <!-- Gender -->
        <div class="space-y-2 sm:col-span-2">
          <Label.Root class={labelClass}>
            النوع <span class="text-destructive">*</span>
          </Label.Root>

          <RadioGroup.Root bind:value={gender} class="grid grid-cols-2 gap-3">
            <Label.Root for="student-male" class={optionClass}>
              <RadioGroup.Item value="male" id="student-male" disabled={isSubmitting} />
              <Mars class="h-4.5 w-4.5" />
              <span>ذكر</span>
            </Label.Root>

            <Label.Root for="student-female" class={optionClass}>
              <RadioGroup.Item value="female" id="student-female" disabled={isSubmitting} />
              <Venus class="h-4.5 w-4.5" />
              <span>أنثى</span>
            </Label.Root>
          </RadioGroup.Root>
        </div>
      </div>
    </section>

    <!-- ───────── Contact info ───────── -->
    <section class="space-y-5">
      <div class="flex items-center gap-3">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"
        >
          <Phone class="h-4 w-4" />
        </span>
        <h3 class="text-sm font-bold text-foreground">بيانات التواصل</h3>
        <div class="h-px flex-1 bg-border"></div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <!-- Home Phone -->
        <div class="space-y-2">
          <Label.Root for="student-phone-home" class={labelClass}>هاتف المنزل</Label.Root>

          <div class="group relative">
            <House class={iconClass} />
            <Input
              id="student-phone-home"
              bind:value={phoneHome}
              placeholder="رقم هاتف المنزل"
              dir="ltr"
              disabled={isSubmitting}
              class="{inputClass} pe-11 text-end"
            />
          </div>
        </div>

        <!-- Work Phone -->
        <div class="space-y-2">
          <Label.Root for="student-phone-work" class={labelClass}>هاتف العمل</Label.Root>

          <div class="group relative">
            <Briefcase class={iconClass} />
            <Input
              id="student-phone-work"
              bind:value={phoneWork}
              placeholder="رقم هاتف العمل"
              dir="ltr"
              disabled={isSubmitting}
              class="{inputClass} pe-11 text-end"
            />
          </div>
        </div>

        <!-- Address -->
        <div class="space-y-2 sm:col-span-2">
          <Label.Root for="student-address" class={labelClass}>العنوان</Label.Root>

          <div class="group relative">
            <MapPin
              class="pointer-events-none absolute inset-s-3.5 top-3.5 h-4.5 w-4.5 text-muted-foreground/70 transition-colors group-focus-within:text-primary"
            />
            <Textarea
              id="student-address"
              bind:value={address}
              placeholder="عنوان المتدرب..."
              rows={3}
              disabled={isSubmitting}
              class="resize-none rounded-xl ps-11 {fieldClass}"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</FormLayout>
