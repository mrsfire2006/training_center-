<script lang="ts">
  import { onMount } from 'svelte'
  import * as Sidebar from '$lib/components/ui/sidebar/index.js'

  import {
    Menu,
    ChevronLeft,
    Search,
    Sun,
    Moon,
    Bell,
    LogOut,
    Check,
    ChevronDown,
    Users,
    CalendarCheck,
    BookOpen,
    LayoutDashboard,
    BarChart3,
    GraduationCap
  } from '@lucide/svelte'
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js'
  import { navigate, route } from 'sv-router/generated'

  type NavPath =
    | '/dashboard'
    | '/dashboard/students'
    | '/dashboard/courses'
    | '/dashboard/bookings'
    | '/dashboard/reports'
    | '/dashboard/teachers'

  type Notification = {
    id: string
    title: string
    message: string
    createdAt: string
    read: boolean
    route?: NavPath
  }

  type SearchResult = {
    label: string
    sub: string
    href: NavPath
    tag: string
  }

  // =========================================
  // Route Metadata
  // =========================================

  const ROUTE_META: Record<string, string> = {
    '/dashboard': 'الرئيسية',
    '/dashboard/students': 'المتدربون',
    '/dashboard/courses': 'الكورسات',
    '/dashboard/bookings': 'الحجوزات',
    '/dashboard/reports': 'التقارير',
    '/dashboard/teachers': 'المدربون'
  }

  // =========================================
  // Temporary Mock Data
  // =========================================

  const students = [
    { id: 'ST-001', name: 'أحمد محمد', phone: '01012345678' },
    { id: 'ST-002', name: 'محمد علي', phone: '01112345678' },
    { id: 'ST-003', name: 'محمود حسن', phone: '01212345678' },
    { id: 'ST-004', name: 'يوسف إبراهيم', phone: '01512345678' }
  ]

  const courses = [
    {
      id: 'CR-001',
      title: 'Full Stack Development',
      category: 'Programming'
    },
    {
      id: 'CR-002',
      title: 'Graphic Design',
      category: 'Design'
    },
    {
      id: 'CR-003',
      title: 'Digital Marketing',
      category: 'Marketing'
    }
  ]

  const bookings = [
    { id: 'BK-001', studentId: 'ST-001' },
    { id: 'BK-002', studentId: 'ST-002' },
    { id: 'BK-003', studentId: 'ST-003' }
  ]

  // =========================================
  // Local State
  // =========================================

  let notifications = $state<Notification[]>([
    {
      id: '1',
      title: 'متدرب جديد',
      message: 'تم تسجيل متدرب جديد في الأكاديمية.',
      createdAt: 'منذ 5 دقائق',
      read: false,
      route: '/dashboard/students'
    },
    {
      id: '2',
      title: 'حجز جديد',
      message: 'تم إنشاء حجز جديد لأحد الكورسات.',
      createdAt: 'منذ 20 دقيقة',
      read: false,
      route: '/dashboard/bookings'
    },
    {
      id: '3',
      title: 'كورس جديد',
      message: 'تمت إضافة برنامج تدريبي جديد.',
      createdAt: 'منذ ساعة',
      read: true,
      route: '/dashboard/courses'
    }
  ])

  let notificationsOpen = $state(false)
  let searchFocused = $state(false)
  let globalSearch = $state('')
  let darkMode = $state(false)

  // =========================================
  // Theme Initialization
  // =========================================

  onMount(() => {
    darkMode = document.documentElement.classList.contains('dark')
  })

  // =========================================
  // Current Route
  // =========================================

  const currentPath = $derived(route.pathname)

  const pageTitle = $derived.by(() => {
    if (ROUTE_META[currentPath]) {
      return ROUTE_META[currentPath]
    }

    if (currentPath.startsWith('/dashboard/students/')) {
      return 'ملف المتدرب'
    }

    return 'الرئيسية'
  })

  const pages = [
    { label: 'الرئيسية', href: '/dashboard', desc: 'نظرة عامة على النشاط', icon: LayoutDashboard },
    {
      label: 'المتدربون',
      href: '/dashboard/students',
      desc: 'إدارة بيانات المتدربين',
      icon: Users
    },
    { label: 'المدربون', href: '/dashboard/teachers', desc: 'فريق المدربين', icon: GraduationCap },
    { label: 'الدورات', href: '/dashboard/courses', desc: 'الدورات والمواعيد', icon: BookOpen },
    {
      label: 'الحجوزات',
      href: '/dashboard/bookings',
      desc: 'متابعة الحجوزات والتسجيل',
      icon: CalendarCheck
    },
    { label: 'التقارير', href: '/dashboard/reports', desc: 'إحصائيات وتحليلات', icon: BarChart3 }
  ]

  const currentPage = $derived(
    pages.find(
      (p) =>
        currentPath === p.href || (p.href !== '/dashboard' && currentPath.startsWith(`${p.href}/`))
    )?.label ?? pageTitle
  )

  // =========================================
  // Date
  // =========================================

  const todayLabel = new Intl.DateTimeFormat('ar-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date())

  // =========================================
  // Notifications
  // =========================================

  const unreadCount = $derived(notifications.filter((notification) => !notification.read).length)

  function markNotificationRead(id: string) {
    const notification = notifications.find((item) => item.id === id)

    if (notification) {
      notification.read = true
    }
  }

  function markAllNotificationsRead() {
    notifications.forEach((notification) => {
      notification.read = true
    })
  }

  function handleNotification(notification: Notification) {
    markNotificationRead(notification.id)

    if (notification.route) {
      navigate(notification.route)
    }

    notificationsOpen = false
  }

  // =========================================
  // Global Search
  // =========================================

  const searchResults = $derived.by(() => {
    const query = globalSearch.trim().toLowerCase()

    if (!query) return []

    const results: SearchResult[] = []

    // Search Students
    for (const student of students) {
      const matches =
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.phone.includes(query)

      if (matches) {
        results.push({
          label: student.name,
          sub: `${student.id} · ${student.phone}`,
          href: '/dashboard/students',
          tag: 'متدرب'
        })
      }
    }

    // Search Courses
    for (const course of courses) {
      const matches =
        course.title.toLowerCase().includes(query) || course.category.toLowerCase().includes(query)

      if (matches) {
        results.push({
          label: course.title,
          sub: course.category,
          href: '/dashboard/courses',
          tag: 'كورس'
        })
      }
    }

    // Search Bookings
    for (const booking of bookings) {
      if (booking.id.toLowerCase().includes(query)) {
        const studentName = students.find((student) => student.id === booking.studentId)?.name ?? ''

        results.push({
          label: booking.id,
          sub: studentName,
          href: '/dashboard/bookings',
          tag: 'حجز'
        })
      }
    }

    return results.slice(0, 7)
  })

  function handleSearchResult(item: SearchResult) {
    navigate(item.href)

    globalSearch = ''
    searchFocused = false
  }

  // =========================================
  // Theme
  // =========================================

  function toggleTheme() {
    darkMode = !document.documentElement.classList.contains('dark')

    document.documentElement.classList.toggle('dark', darkMode)
  }

  // =========================================
  // Logout
  // =========================================

  function logout() {
    navigate('/auth/login')
  }

  // =========================================
  // Close Dropdowns
  // =========================================

  function handleWindowClick(event: MouseEvent) {
    const target = event.target

    if (!(target instanceof Element)) return

    if (!target.closest('.topbar-dropdown')) {
      notificationsOpen = false
    }

    if (!target.closest('.global-search-box')) {
      searchFocused = false
    }
  }
  const current = $derived(pages.find((p) => p.label === currentPage))
  const CurrentIcon = $derived(current?.icon)
</script>

<svelte:window onclick={handleWindowClick} />

<header
  class="sticky top-0 z-30 flex min-h-22 items-center justify-between gap-4 border-b border-border/80 bg-card/95 px-4 backdrop-blur-xl sm:px-6 lg:px-9"
>
  <!-- =====================================
       Page Information
  ====================================== -->

  <div class="flex min-w-0 items-center gap-3">
    <!-- Mobile Sidebar Trigger -->

    <Sidebar.Trigger
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground lg:hidden"
      aria-label="فتح القائمة"
      title="فتح القائمة"
    >
      <Menu size={18} />
    </Sidebar.Trigger>

    <!-- Page Title -->

    <div class="min-w-0">
      <div class="flex items-center gap-2 text-[10px] font-bold text-muted-foreground">
        <span>أُفُق</span>

        <ChevronLeft size={12} />

        <DropdownMenu.Root>
          <DropdownMenu.Trigger
            aria-current="page"
            class="group inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card ps-2 pe-2.5 text-sm font-bold text-foreground shadow-xs outline-none transition-all
           hover:border-input hover:bg-muted/60
           focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10
           data-[state=open]:border-primary/40 data-[state=open]:bg-muted/60"
          >
            {#if CurrentIcon}
              <span
                class="flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary"
              >
                <CurrentIcon size={14} strokeWidth={2.2} />
              </span>
            {/if}

            <span>{pageTitle}</span>

            <ChevronDown
              size={14}
              strokeWidth={2.4}
              class="text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
            />
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              sideOffset={8}
              class="z-50 w-60 overflow-hidden rounded-xl border border-border bg-popover p-1.5 text-popover-foreground
             shadow-[0_10px_30px_-10px_rgba(21,48,37,0.3)]
             data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
             data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
            >
              <div class="space-y-px">
                {#each pages as p (p.href)}
                  {@const active = currentPage === p.label}
                  {@const Icon = p.icon}

                  <DropdownMenu.Item
                    onSelect={() => navigate(p.href as NavPath)}
                    class="group/item relative flex h-10 cursor-pointer items-center gap-3 rounded-lg px-2.5 text-[13px] outline-none transition-colors
                   data-highlighted:bg-muted
                   {active
                      ? 'bg-accent/60 font-bold text-foreground'
                      : 'font-semibold text-foreground/75 data-highlighted:text-foreground'}"
                  >
                    <!-- شريط الصفحة الحالية -->
                    {#if active}
                      <span
                        class="absolute inset-y-2 start-0 w-[3px] rounded-full bg-primary"
                        aria-hidden="true"
                      ></span>
                    {/if}

                    <span
                      class="flex size-7 shrink-0 items-center justify-center rounded-md transition-colors
                     {active
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground group-data-highlighted/item:bg-accent group-data-highlighted/item:text-accent-foreground'}"
                    >
                      <Icon size={15} strokeWidth={2.2} />
                    </span>

                    <span class="flex-1 truncate">{p.label}</span>

                    {#if active}
                      <Check size={14} strokeWidth={2.8} class="text-primary" />
                    {/if}
                  </DropdownMenu.Item>
                {/each}
              </div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      <div class="mt-1 truncate text-[14px] font-extrabold text-foreground sm:text-[15px]">
        {pageTitle === 'الرئيسية' ? 'نظرة عامة على الأكاديمية' : pageTitle}
      </div>
    </div>
  </div>

  <!-- =====================================
       Header Actions
  ====================================== -->

  <div class="flex shrink-0 items-center gap-2 sm:gap-3">
    <!-- Date -->

    <span class="hidden text-[11px] font-semibold text-muted-foreground xl:block">
      {todayLabel}
    </span>

    <!-- =================================
         Global Search
    ================================== -->

    <div class="global-search-box relative hidden md:block md:w-57.5 xl:w-67.5">
      <Search
        size={15}
        class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
      />

      <input
        type="search"
        bind:value={globalSearch}
        onfocus={() => (searchFocused = true)}
        placeholder="ابحث عن متدرب، كورس، حجز..."
        class="h-10 w-full rounded-xl border border-border bg-background pr-10 pl-3 text-[11px] text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
      />

      {#if searchFocused && globalSearch.trim().length > 0}
        <div
          class="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
        >
          <div
            class="border-b border-border px-4 py-3 text-[10px] font-extrabold text-muted-foreground"
          >
            نتائج البحث
          </div>

          {#if searchResults.length > 0}
            {#each searchResults as item, i (i)}
              <button
                type="button"
                onclick={() => handleSearchResult(item)}
                class="flex w-full items-center justify-between gap-3 px-4 py-3 text-right transition hover:bg-muted"
              >
                <span class="min-w-0">
                  <span class="block truncate text-[12px] font-bold text-foreground">
                    {item.label}
                  </span>

                  <span class="mt-0.5 block truncate text-[10px] text-muted-foreground">
                    {item.sub}
                  </span>
                </span>

                <span
                  class="shrink-0 rounded-lg bg-accent px-2 py-1 text-[9px] font-bold text-accent-foreground"
                >
                  {item.tag}
                </span>
              </button>
            {/each}
          {:else}
            <div class="px-4 py-6 text-center text-[11px] text-muted-foreground">
              لا توجد نتائج مطابقة.
            </div>
          {/if}
        </div>
      {/if}
    </div>

    <!-- =================================
         Theme Toggle
    ================================== -->

    <button
      type="button"
      onclick={toggleTheme}
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition hover:bg-muted hover:text-foreground"
      aria-label="تبديل المظهر"
      aria-pressed={darkMode}
      title="تبديل المظهر"
    >
      {#if darkMode}
        <Sun size={17} />
      {:else}
        <Moon size={17} />
      {/if}
    </button>

    <!-- =================================
         Notifications
    ================================== -->

    <div class="topbar-dropdown relative">
      <button
        type="button"
        onclick={() => (notificationsOpen = !notificationsOpen)}
        class="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition hover:bg-muted hover:text-foreground"
        aria-label="الإشعارات"
        aria-expanded={notificationsOpen}
        title="الإشعارات"
      >
        <Bell size={17} />

        {#if unreadCount > 0}
          <span
            class="absolute -left-1 -top-1 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-extrabold text-primary-foreground"
          >
            {unreadCount}
          </span>
        {/if}
      </button>

      {#if notificationsOpen}
        <div
          class="absolute left-0 top-12 z-50 w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
        >
          <!-- Notifications Header -->

          <div class="flex items-center justify-between border-b border-border px-4 py-3">
            <span class="text-[12px] font-extrabold text-popover-foreground"> الإشعارات </span>

            {#if unreadCount > 0}
              <button
                type="button"
                onclick={markAllNotificationsRead}
                class="text-[10px] font-bold text-primary transition hover:opacity-75"
              >
                تحديد الكل كمقروء
              </button>
            {/if}
          </div>

          <!-- Notifications List -->

          <div class="max-h-82.5 divide-y divide-border overflow-y-auto">
            {#each notifications as notification (notification.id)}
              <button
                type="button"
                onclick={() => handleNotification(notification)}
                class="flex w-full items-start gap-3 px-4 py-3 text-right transition hover:bg-muted"
                class:opacity-65={notification.read}
              >
                <span
                  class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  class:bg-border={notification.read}
                  class:bg-primary={!notification.read}
                ></span>

                <span class="min-w-0">
                  <span class="block text-[11px] font-bold text-popover-foreground">
                    {notification.title}
                  </span>

                  <span class="mt-1 block text-[10px] leading-5 text-muted-foreground">
                    {notification.message}
                  </span>

                  <span class="mt-1 block text-[9px] text-muted-foreground/80">
                    {notification.createdAt}
                  </span>
                </span>
              </button>
            {:else}
              <div class="px-4 py-8 text-center text-[11px] text-muted-foreground">
                لا توجد إشعارات.
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <!-- =================================
         Logout
    ================================== -->

    <button
      type="button"
      onclick={logout}
      class="hidden h-10 shrink-0 items-center gap-2 rounded-xl border border-border px-3 text-[11px] font-bold text-muted-foreground transition hover:border-destructive/25 hover:bg-destructive/5 hover:text-destructive sm:flex"
      title="تسجيل الخروج"
      aria-label="تسجيل الخروج"
    >
      <LogOut size={15} />

      <span>خروج</span>
    </button>
  </div>
</header>
