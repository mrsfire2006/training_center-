<script lang="ts">
  import FormLayout from '../../_components/FormLayout.svelte'

  import { updateStudentSchema, type ReadStudent } from '@training-center/shared'

  import type { Snippet } from 'svelte'

  import Input from '$lib/components/ui/input/input.svelte'
  import Textarea from '$lib/components/ui/textarea/textarea.svelte'
  import * as Label from '$lib/components/ui/label/index.js'
  import * as RadioGroup from '$lib/components/ui/radio-group/index.js'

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
      class="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
      role="alert"
    >
      {errorMessage}
    </div>
  {/if}

  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <!-- Name -->
    <div class="space-y-2 sm:col-span-2">
      <Label.Root for={`student-name-${student.id}`}>الاسم الكامل *</Label.Root>

      <Input
        id={`student-name-${student.id}`}
        bind:value={name}
        placeholder="مثال: أحمد محمد علي"
        disabled={isSubmitting}
        maxlength={255}
      />
    </div>

    <!-- National ID -->
    <div class="space-y-2 sm:col-span-2">
      <Label.Root for={`student-nid-${student.id}`}>الرقم القومي *</Label.Root>

      <Input
        id={`student-nid-${student.id}`}
        bind:value={nid}
        placeholder="أدخل الرقم القومي"
        dir="ltr"
        disabled={isSubmitting}
        maxlength={255}
      />
    </div>

    <!-- Gender -->
    <div class="space-y-3 sm:col-span-2">
      <Label.Root>النوع *</Label.Root>

      <RadioGroup.Root bind:value={gender} class="flex items-center gap-6">
        <div class="flex items-center gap-2">
          <RadioGroup.Item value="male" id={`student-male-${student.id}`} disabled={isSubmitting} />
          <Label.Root for={`student-male-${student.id}`}>ذكر</Label.Root>
        </div>

        <div class="flex items-center gap-2">
          <RadioGroup.Item
            value="female"
            id={`student-female-${student.id}`}
            disabled={isSubmitting}
          />
          <Label.Root for={`student-female-${student.id}`}>أنثى</Label.Root>
        </div>
      </RadioGroup.Root>
    </div>

    <!-- Home Phone -->
    <div class="space-y-2">
      <Label.Root for={`student-phone-home-${student.id}`}>هاتف المنزل</Label.Root>

      <Input
        id={`student-phone-home-${student.id}`}
        bind:value={phoneHome}
        placeholder="رقم هاتف المنزل"
        dir="ltr"
        disabled={isSubmitting}
      />
    </div>

    <!-- Work Phone -->
    <div class="space-y-2">
      <Label.Root for={`student-phone-work-${student.id}`}>هاتف العمل</Label.Root>

      <Input
        id={`student-phone-work-${student.id}`}
        bind:value={phoneWork}
        placeholder="رقم هاتف العمل"
        dir="ltr"
        disabled={isSubmitting}
      />
    </div>

    <!-- Address -->
    <div class="space-y-2 sm:col-span-2">
      <Label.Root for={`student-address-${student.id}`}>العنوان</Label.Root>

      <Textarea
        id={`student-address-${student.id}`}
        bind:value={address}
        placeholder="عنوان المتدرب..."
        rows={3}
        disabled={isSubmitting}
      />
    </div>
  </div>
</FormLayout>
