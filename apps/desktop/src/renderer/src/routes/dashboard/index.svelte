<script lang="ts">
  import KPICard from '$lib/components/shared/KPICard.svelte'
  import Button from '$lib/components/ui/button/button.svelte'
  import type { KPIS } from '$lib/constants/kpis'
  import { userStore } from '$lib/stores/user.store.svelte'

  import { Plus, Ticket } from '@lucide/svelte'
  import type { DashboardStats } from '@training-center/shared'

  import { onMount } from 'svelte'

  type DashboardRoute = 'students' | 'courses' | 'bookings' | 'reports'
  const centerName = 'مركز تدريب علوم الحاسب الآلي وتكنولوجيا المعلومات واللغات'
  type Props = {
    onCreateBooking?: () => void
    onCreateStudent?: () => void
    onNavigate?: (route: DashboardRoute) => void
  }

  let {
    // onCreateBooking = () => {},
    onCreateStudent = () => {},
    // onNavigate = () => {}
  }: Props = $props()

  let dashboard = $state<DashboardStats>({
    totalStudents: 0,
    activeStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    activeCourses: 0,
    upcomingCourses: 0,
    totalReservations: 0,
    activeReservations: 0,
    pendingReservations: 0,
    monthlyRevenue: 0,
    totalRevenue: 0,
    totalOutstanding: 0
  })

  const todayLabel = new Intl.DateTimeFormat('ar-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date())

  const moneyFormatter = new Intl.NumberFormat('ar-US', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0
  })

  function formatEGP(value: number): string {
    return moneyFormatter.format(value)
  }

  async function loadDashboard(): Promise<void> {
    const result = await window.api.apiFetch<DashboardStats>('/api/dashboard')
    if (result.success) {
      dashboard = result.data
    }
  }

  onMount(() => {
    void loadDashboard().catch((error: unknown) => {
      console.error('Failed to load dashboard:', error)
    })
  })

  let kpis = $derived<KPIS[]>([
    {
      label: 'إجمالي المتدربين',
      value: dashboard.totalStudents.toLocaleString('ar-US'),
      note: `${dashboard.activeStudents.toLocaleString('ar-US')} متدرب نشط`,
      icon: 'users',
      route: '/dashboard/students',
      tone: 'mint'
    },
    {
      label: 'الدورات النشطة',
      value: dashboard.activeCourses.toLocaleString('ar-US'),
      note: `${dashboard.upcomingCourses.toLocaleString('ar-US')} كورس قريبًا`,
      icon: 'bookOpen',
      route: '/dashboard/courses',
      tone: 'blue'
    },
    {
      label: 'الحجوزات النشطة',
      value: dashboard.activeReservations.toLocaleString('ar-US'),
      note: `${dashboard.pendingReservations.toLocaleString('ar-US')} حجز بانتظار التأكيد`,
      icon: 'ticket',
      route: '/dashboard/bookings',
      tone: 'amber'
    },
    {
      label: 'تحصيلات هذا الشهر',
      value: `${dashboard.monthlyRevenue} \u200Eج.م\u200E`,
      note: `إجمالي التحصيل ${dashboard.totalRevenue} \u200Eج.م\u200E`,
      icon: 'wallet',
      route: '/dashboard/reports',
      tone: 'violet'
    }
  ])
</script>

<div dir="rtl" class="w-full space-y-5">
  <!-- Hero -->
  <section
    class="relative overflow-hidden rounded-[26px] bg-sidebar px-6 py-7 text-white shadow-xl shadow-primary/10 sm:px-8 sm:py-8"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -left-10 -top-20 h-64 w-64 rounded-full border border-white/8"
    ></div>
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -left-1 top-8 h-40 w-40 rounded-full border border-white/[.07]"
    ></div>

    <div class="relative z-10 flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <div class="mb-3 flex items-center gap-2 text-[11px] font-bold text-sidebar-foreground/80">
          <span class="h-2 w-2 rounded-full bg-sidebar-active"></span>
          {todayLabel}
        </div>

        <h1 class="text-[25px] font-extrabold leading-tight tracking-tight sm:text-[31px]">
          مرحباً، {userStore.fullName || 'مرحباً بك'}
        </h1>

        <p class="mt-3 max-w-xl text-[12px] leading-7 text-sidebar-foreground/80 sm:text-[13px]">
          هذه نظرة سريعة على حركة الأكاديمية. تابع المتدربين والكورسات والحجوزات من مكان واحد.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <Button variant="destructive" onclick={onCreateStudent}>
          <Ticket class="h-4 w-4" strokeWidth={1.8} />
          <span>حجز جديد</span>
        </Button>

        <Button>
          <Plus class="h-4 w-4" />
          <span>إضافة متدرب</span>
        </Button>
      </div>
    </div>

    <div
      class="relative z-10 mt-7 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/10 pt-4 text-[10px] font-semibold text-sidebar-foreground/70"
    >
      <span>
        المركز:
        <strong class="mr-1 text-white">{centerName}</strong>
      </span>
      <span>
        المستحقات المفتوحة:
        <strong class="mr-1 text-white tabular-nums">
          {formatEGP(dashboard.totalOutstanding)}
        </strong>
      </span>
      <span>
        إجمالي التسجيلات:
        <strong class="mr-1 text-white tabular-nums">
          {dashboard.totalReservations.toLocaleString('ar-US')}
        </strong>
      </span>
    </div>
  </section>

  <!-- KPI cards -->
  <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
    {#each kpis as item (item.route)}
      <KPICard {item} anchor={true} />
    {/each}
  </section>
</div>
