<script lang="ts">
  import { onMount } from 'svelte'
  import {
    Download,
    Search,
    Users,
    Eye,
    Pencil,
    Trash,
    House,
    Briefcase,
    GraduationCap,
    Mars,
    Venus,

    CircleDot,

    ChevronDown,

    Check,

    UsersIcon




  } from '@lucide/svelte'
  import * as Select from '$lib/components/ui/select/index.js'

  import Button from '$lib/components/ui/button/button.svelte'
  import PageLayout from '../_components/PageLayout.svelte'

  import { studentsStore } from '$lib/stores/students.store.svelte'

  import type { ReadStudent, ReadStudentsResponse } from '@training-center/shared'
  import { SvelteURLSearchParams } from 'svelte/reactivity'
  import type { DataTableColumn } from '../_components/DataTable.svelte'
  import DataTable from '../_components/DataTable.svelte'
  import CreateStudentForm from './_components/CreateStudentForm.svelte'
  import EditStudentForm from './_components/EditStudentForm.svelte'
  const genderOptions = [
    { value: 'all', label: 'كل الأنواع', icon: UsersIcon },
    { value: 'male', label: 'ذكر', icon: Mars },
    { value: 'female', label: 'أنثى', icon: Venus }
  ] as const

  const statusOptions = [
    { value: 'all', label: 'كل الحالات', dot: 'bg-muted-foreground/40' },
    { value: 'active', label: 'نشط', dot: 'bg-success' },
    { value: 'inactive', label: 'غير نشط', dot: 'bg-muted-foreground/60' }
  ] as const

  const selectedGender = $derived(genderOptions.find((o) => o.value === genderFilter))
  const selectedStatus = $derived(statusOptions.find((o) => o.value === statusFilter))

  const triggerClass =
    'group h-11! w-full gap-0 overflow-hidden rounded-xl border-input bg-card p-0 text-[13px] font-medium shadow-xs transition-all ' +
    'hover:border-primary/40 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 ' +
    'data-[state=open]:border-primary data-[state=open]:ring-4 data-[state=open]:ring-primary/10 [&>svg]:hidden'

  const contentClass =
    'rounded-xl border-border bg-popover p-1.5 shadow-[0_16px_32px_-8px_rgba(21,48,37,0.22)]'

  const itemClass =
    'cursor-pointer rounded-lg px-2.5 py-2 text-[13px] font-medium ' +
    'data-highlighted:bg-accent data-highlighted:text-accent-foreground ' +
    'data-[state=checked]:text-primary [&>span:first-child]:hidden'

  type GenderFilter = 'all' | 'male' | 'female'
  type StatusFilter = 'all' | 'active' | 'inactive'

  let search = $state('')
  let genderFilter = $state<GenderFilter>('all')
  let statusFilter = $state<StatusFilter>('all')
  let errorMessage = $state<string | null>(null)
  let deletingStudentId = $state<number | null>(null)
  // let deleteError = $state<string | null>(null)
  let isExportingAll = $state(false)
  // let exportError = $state<string | null>(null)
  // Fetch students
  async function loadStudents(page = 1) {
    studentsStore.isLoading = true
    errorMessage = null

    const params = new SvelteURLSearchParams({
      page: String(page),
      pageSize: String(studentsStore.pagination.pageSize)
    })

    if (search.trim()) {
      params.set('search', search.trim())
    }

    if (genderFilter !== 'all') {
      params.set('gender', genderFilter)
    }

    if (statusFilter !== 'all') {
      params.set('status', statusFilter)
    }

    try {
      const result = await window.api.apiFetch<ReadStudentsResponse>(
        `/api/students?${params.toString()}`
      )

      if (!result.success) {
        errorMessage = 'تعذر تحميل بيانات المتدربين.'
        return
      }

      studentsStore.students = result.data.data
      studentsStore.pagination = result.data.pagination
    } catch (error) {
      console.error('Failed to load students:', error)
      errorMessage = 'حدث خطأ أثناء تحميل بيانات المتدربين.'
    } finally {
      studentsStore.isLoading = false
    }
  }

  // Filters
  function resetFilters() {
    search = ''
    genderFilter = 'all'
    statusFilter = 'all'

    void loadStudents(1)
  }

  // Pagination
  const pagination = $derived({
    page: studentsStore.pagination.page,
    pageSize: studentsStore.pagination.pageSize,
    total: studentsStore.pagination.total,
    onchange: (page: number) => {
      void loadStudents(page)
    }
  })

  // Helpers
  function getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0] ?? '')
      .join('')
  }

  function formatArabicDate(value: Date | string): string {
    const date = value instanceof Date ? value : new Date(value)

    if (Number.isNaN(date.getTime())) return '—'

    return new Intl.DateTimeFormat('ar-US', {
      dateStyle: 'medium'
    }).format(date)
  }

  // Export current page
  function createStudentsCsv(students: ReadStudent[]): string {
    const headers = [
      'ID',
      'Name',
      'National ID',
      'Home Phone',
      'Work Phone',
      'Courses Count',
      'Gender',
      'Status'
    ]

    const rows = students.map((student) => [
      student.id,
      student.name,
      student.nid,
      student.phoneHome ?? '',
      student.phoneWork ?? '',
      student.coursesCount,
      student.gender === 'male' ? 'ذكر' : 'أنثى',
      student.isActive ? 'نشط' : 'غير نشط'
    ])

    const escapeCsv = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`

    return [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n')
  }

  async function exportStudents() {
    if (studentsStore.students.length === 0) return

    try {
      const csv = createStudentsCsv(studentsStore.students)
      await window.api.exportStudents(csv)
    } catch (error) {
      console.error('Failed to export students:', error)
    }
  }

  // Export all students
  async function exportAllStudents() {
    isExportingAll = true
    // exportError = null

    try {
      const pageSize = 500

      // Fetch the first page to get the total number of pages.
      const firstParams = new SvelteURLSearchParams({
        page: '1',
        pageSize: String(pageSize)
      })

      const firstResult = await window.api.apiFetch<ReadStudentsResponse>(
        `/api/students?${firstParams.toString()}`
      )

      if (!firstResult.success) {
        throw new Error('Failed to fetch students')
      }

      const allStudents: ReadStudent[] = [...firstResult.data.data]

      const totalPages = firstResult.data.pagination.totalPages

      // Fetch the remaining pages.
      for (let page = 2; page <= totalPages; page++) {
        const params = new SvelteURLSearchParams({
          page: String(page),
          pageSize: String(pageSize)
        })

        const result = await window.api.apiFetch<ReadStudentsResponse>(
          `/api/students?${params.toString()}`
        )

        if (!result.success) {
          throw new Error(`Failed to fetch students page ${page}`)
        }

        allStudents.push(...result.data.data)
      }

      if (allStudents.length === 0) {
        // exportError = 'لا توجد بيانات متدربين لتصديرها.'
        return
      }

      const csv = createStudentsCsv(allStudents)

      await window.api.exportStudents(csv)
    } catch (error) {
      console.error('Failed to export all students:', error)
      // exportError = 'تعذر تصدير جميع المتدربين. حاول مرة أخرى.'
    } finally {
      isExportingAll = false
    }
  }

  onMount(() => {
    void loadStudents()
  })
  async function removeStudent(studentId: number, studentName: string) {
    if (deletingStudentId !== null) return

    const confirmed = window.confirm(
      `هل أنت متأكد من حذف المتدرب "${studentName}"؟\nلا يمكن التراجع عن هذا الإجراء.`
    )

    if (!confirmed) return

    deletingStudentId = studentId
    // deleteError = null

    try {
      const endpoint = `/api/students/${studentId}`

      const result = await window.api.apiFetch<ReadStudent>(endpoint, {
        method: 'DELETE'
      })

      if (!result.success) {
        // deleteError = 'تعذر حذف المتدرب.'
        return
      }

      // حساب الصفحة المناسبة بعد الحذف
      const currentPage = studentsStore.pagination.page
      const pageSize = studentsStore.pagination.pageSize
      const nextTotal = Math.max(0, studentsStore.pagination.total - 1)
      const nextTotalPages = Math.ceil(nextTotal / pageSize)

      const targetPage = Math.min(currentPage, Math.max(1, nextTotalPages))

      // إعادة تحميل البيانات بعد الحذف
      await loadStudents(targetPage)
    } catch (error) {
      console.error('Failed to delete student:', error)
      // deleteError = 'حدث خطأ أثناء حذف المتدرب.'
    } finally {
      deletingStudentId = null
    }
  }
  function coursesLabel(count: number): string {
    if (count === 1) return 'دورة'
    if (count === 2) return 'دورات'
    if (count >= 3 && count <= 10) return 'دورات'
    return 'دورة'
  }
  const columns: DataTableColumn<ReadStudent>[] = [
    { id: 'student', header: 'المتدرب', cell: studentCell },
    { id: 'contact', header: 'بيانات التواصل', cell: contactCell },
    {
      id: 'createdAt',
      header: 'تاريخ التسجيل',
      cell: createdAtCell,
      cellClass: 'whitespace-nowrap'
    },
    { id: 'courses', header: 'الدورات', cell: coursesCell },
    { id: 'gender', header: 'النوع', cell: genderCell },
    { id: 'status', header: 'الحالة', cell: statusCell }
  ]
  let selectedStudent = $state<ReadStudent | null>(null)
  let isEditOpen = $state(false)

  function openEditStudent(student: ReadStudent) {
    selectedStudent = student
    isEditOpen = true
  }
</script>

{#snippet studentCell(student: ReadStudent)}
  <div class="flex items-center gap-3">
    <span
      class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/15"
    >
      {getInitials(student.name)}
    </span>

    <div class="min-w-0 space-y-0.5">
      <span class="block truncate text-sm font-semibold text-foreground">
        {student.name}
      </span>
      <span class="block font-mono text-[11px] text-muted-foreground">
        #{student.id}
      </span>
    </div>
  </div>
{/snippet}

{#snippet contactCell(student: ReadStudent)}
  <div class="space-y-2">
    <div class="flex items-center gap-2.5">
      <span
        class={[
          'flex size-7 shrink-0 items-center justify-center rounded-lg',
          student.phoneHome ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground/50'
        ]}
      >
        <House class="size-3.5" />
      </span>

      <div class="leading-tight">
        <span
          dir="ltr"
          class={[
            'block w-fit text-sm font-medium tabular-nums',
            student.phoneHome ? 'text-foreground' : 'text-muted-foreground/60'
          ]}
        >
          {student.phoneHome ?? '—'}
        </span>
        <span class="text-[10px] text-muted-foreground">هاتف المنزل</span>
      </div>
    </div>

    <div class="flex items-center gap-2.5">
      <span
        class={[
          'flex size-7 shrink-0 items-center justify-center rounded-lg',
          student.phoneWork
            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
            : 'bg-muted text-muted-foreground/50'
        ]}
      >
        <Briefcase class="size-3.5" />
      </span>

      <div class="leading-tight">
        <span
          dir="ltr"
          class={[
            'block w-fit text-sm font-medium tabular-nums',
            student.phoneWork ? 'text-foreground' : 'text-muted-foreground/60'
          ]}
        >
          {student.phoneWork ?? '—'}
        </span>
        <span class="text-[10px] text-muted-foreground">هاتف العمل</span>
      </div>
    </div>
  </div>
{/snippet}

{#snippet createdAtCell(student: ReadStudent)}
  {formatArabicDate(student.createdAt)}
{/snippet}

{#snippet coursesCell(student: ReadStudent)}
  {#if student.coursesCount > 0}
    <div class="flex items-center gap-2.5">
      <span
        class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
      >
        <GraduationCap class="size-4.5" />
      </span>

      <div class="leading-tight">
        <span class="block text-sm font-bold text-foreground tabular-nums">
          {student.coursesCount}
        </span>
        <span class="text-[11px] text-muted-foreground">
          {coursesLabel(student.coursesCount)}
        </span>
      </div>
    </div>
  {:else}
    <div class="flex items-center gap-2.5 text-muted-foreground/60">
      <span
        class="flex size-9 shrink-0 items-center justify-center rounded-xl border border-dashed border-border"
      >
        <GraduationCap class="size-4.5" />
      </span>
      <span class="text-[11px]">بدون دورات</span>
    </div>
  {/if}
{/snippet}

{#snippet genderCell(student: ReadStudent)}
  {@const isMale = student.gender === 'male'}
  <span
    class={[
      'inline-flex items-center gap-1.5 rounded-full py-1 ps-1.5 pe-2.5 text-xs font-semibold',
      isMale
        ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
        : 'bg-pink-500/10 text-pink-600 dark:text-pink-400'
    ]}
  >
    <span
      class={[
        'flex size-5 items-center justify-center rounded-full',
        isMale ? 'bg-sky-500/15' : 'bg-pink-500/15'
      ]}
    >
      {#if isMale}
        <Mars class="size-3" />
      {:else}
        <Venus class="size-3" />
      {/if}
    </span>
    {isMale ? 'ذكر' : 'أنثى'}
  </span>
{/snippet}

{#snippet statusCell(student: ReadStudent)}
  <span
    class={[
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
      student.isActive ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
    ]}
  >
    <span
      class={['size-1.5 rounded-full', student.isActive ? 'bg-success' : 'bg-muted-foreground/50']}
    ></span>
    {student.isActive ? 'نشط' : 'غير نشط'}
  </span>
{/snippet}

{#snippet rowActions(student: ReadStudent)}
  <button
    type="button"
    title="فتح الملف"
    aria-label="فتح الملف"
    class="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
  >
    <Eye class="size-4" />
  </button>

  <button
    type="button"
    title="تعديل"
    aria-label="تعديل"
    class="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    onclick={() => openEditStudent(student)}
  >
    <Pencil class="size-4" />
  </button>

  <button
    type="button"
    title={deletingStudentId === student.id ? 'جاري الحذف...' : 'حذف'}
    aria-label={deletingStudentId === student.id ? 'جاري الحذف' : 'حذف'}
    class="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:pointer-events-none disabled:opacity-50"
    disabled={deletingStudentId !== null}
    onclick={() => void removeStudent(student.id, student.name)}
  >
    {#if deletingStudentId === student.id}
      <span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      ></span>
    {:else}
      <Trash class="size-4" />
    {/if}
  </button>
{/snippet}
<PageLayout
  heading={{
    eyebrow: 'إدارة الأكاديمية / ملفات المتدربين',
    title: 'المتدربون',
    description: 'إدارة ملفات المتدربين ومتابعة تسجيلاتهم وحالة اشتراكهم من مساحة واحدة.'
  }}
  {pagination}
>
  <!-- Actions -->
  {#snippet actions()}
    <Button variant="destructive" onclick={exportStudents}>
      <Download class="size-4" />
      تصدير الصفحة
    </Button>

    <Button variant="destructive" onclick={exportAllStudents} disabled={isExportingAll}>
      <Download class="size-4" />

      {isExportingAll ? 'جاري التصدير...' : 'تصدير كل المتدربين'}
    </Button>

    <!-- <Button>
      <Plus class="size-4" />
      إضافة متدرب
    </Button> -->
    <CreateStudentForm
      onCreated={async () => {
        await loadStudents()
      }}
    />
  {/snippet}

  <!-- Filters -->
  {#snippet filters()}
    <div class="space-y-3">
      <div class="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(220px,1fr)_180px_180px]">
        <div class="relative">
          <Search
            class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />

          <input
            bind:value={search}
            type="search"
            placeholder="ابحث باسم المتدرب أو رقمه..."
            class="filter-input pr-11 pl-20"
            onchange={() => void loadStudents(1)}
            onkeydown={(event) => {
              if (event.key === 'Enter') {
                void loadStudents(1)
              }
            }}
          />

          <kbd
            class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] font-medium text-muted-foreground shadow-sm"
          >
            Enter ↵
          </kbd>
        </div>

        <!-- النوع -->
        <Select.Root
          type="single"
          value={genderFilter}
          onValueChange={(value) => {
            genderFilter = value as GenderFilter
            void loadStudents(1)
          }}
        >
          <Select.Trigger dir="rtl" class={triggerClass}>
            <span
              class="flex h-full w-11 shrink-0 items-center justify-center border-e border-input/70 bg-muted/50 text-muted-foreground transition-colors group-hover:text-primary group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary"
            >
              {#if selectedGender}
                <selectedGender.icon class="size-4" />
              {/if}
            </span>

            <span class="flex-1 truncate px-3 text-start">{selectedGender?.label}</span>

            <ChevronDown
              class="me-3 size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
            />
          </Select.Trigger>

          <Select.Content dir="rtl" class={contentClass} sideOffset={6}>
            {#each genderOptions as option (option.value)}
              <Select.Item value={option.value} label={option.label} class={itemClass}>
                <span class="flex w-full items-center gap-2.5">
                  <option.icon class="size-4 text-muted-foreground" />
                  <span class="flex-1">{option.label}</span>
                  {#if genderFilter === option.value}
                    <Check class="size-4 text-primary" />
                  {/if}
                </span>
              </Select.Item>
            {/each}
          </Select.Content>
        </Select.Root>

        <!-- الحالة -->
        <Select.Root
          type="single"
          value={statusFilter}
          onValueChange={(value) => {
            statusFilter = value as StatusFilter
            void loadStudents(1)
          }}
        >
          <Select.Trigger dir="rtl" class={triggerClass}>
            <span
              class="flex h-full w-11 shrink-0 items-center justify-center border-e border-input/70 bg-muted/50 text-muted-foreground transition-colors group-hover:text-primary group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary"
            >
              <CircleDot class="size-4" />
            </span>

            <span class="flex flex-1 items-center gap-2 truncate px-3 text-start">
              <span class="size-1.5 shrink-0 rounded-full {selectedStatus?.dot}"></span>
              {selectedStatus?.label}
            </span>

            <ChevronDown
              class="me-3 size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
            />
          </Select.Trigger>

          <Select.Content dir="rtl" class={contentClass} sideOffset={6}>
            {#each statusOptions as option (option.value)}
              <Select.Item value={option.value} label={option.label} class={itemClass}>
                <span class="flex w-full items-center gap-2.5">
                  <span class="size-2 shrink-0 rounded-full {option.dot}"></span>
                  <span class="flex-1">{option.label}</span>
                  {#if statusFilter === option.value}
                    <Check class="size-4 text-primary" />
                  {/if}
                </span>
              </Select.Item>
            {/each}
          </Select.Content>
        </Select.Root>
      </div>

      <div class="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          نتائج البحث:
          <strong class="text-foreground">
            {studentsStore.pagination.total}
          </strong>
          متدرب
        </span>

        <button type="button" onclick={resetFilters} class="font-bold text-primary hover:underline">
          إعادة ضبط الفلاتر
        </button>
      </div>
    </div>
  {/snippet}

  <!-- Table -->
  {#snippet table()}
    <DataTable
      data={studentsStore.students}
      {columns}
      rowKey={(student) => student.id}
      isLoading={studentsStore.isLoading}
      {errorMessage}
      emptyIcon={Users}
      emptyDescription="غيّر معايير البحث أو أضف متدربًا جديدًا."
      onretry={() => void loadStudents()}
      actions={rowActions}
    />
  {/snippet}
</PageLayout>
{#if selectedStudent}
  <EditStudentForm
    student={selectedStudent}
    bind:open={isEditOpen}
    onClose={() => (isEditOpen = false)}
    onUpdated={async () => await loadStudents(studentsStore.pagination.page)}
  />
{/if}
