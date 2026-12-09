<script lang="ts">
  import * as Sidebar from '$lib/components/ui/sidebar/index.js'
  import { useSidebar } from '$lib/components/ui/sidebar/index.js'
  import {
    LayoutDashboard,
    Users,
    BookOpen,
    Ticket,
    ChartNoAxesColumn,
    GraduationCap,
    X,
    Building2,
    LogOut
  } from '@lucide/svelte'
  import { isActive, navigate } from 'sv-router/generated'

  const navItems = [
    {
      id: 'dashboard',
      label: 'الرئيسية',
      hint: 'ملخص الأكاديمية',
      href: '/dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'students',
      label: 'المتدربون',
      hint: 'إدارة ملفات المتدربين',
      href: '/dashboard/students',
      icon: Users
    },

    {
      id: 'teachers',
      label: 'المدربون',
      hint: 'مالك الدورة',
      href: '/dashboard/teachers',
      icon: GraduationCap
    },
    {
      id: 'courses',
      label: 'الدورات',
      hint: 'البرامج التدريبية',
      href: '/dashboard/courses',
      icon: BookOpen
    },
    {
      id: 'bookings',
      label: 'الحجوزات',
      hint: 'التسجيلات والمقاعد',
      href: '/dashboard/bookings',
      icon: Ticket
    },
    {
      id: 'reports',
      label: 'التقارير',
      hint: 'مؤشرات ونتائج',
      href: '/dashboard/reports',
      icon: ChartNoAxesColumn
    }
  ] as const

  const centerName = `مركز تدريب علوم الحاسب الآلي
وتكنولوجيا المعلومات واللغات`

  const currentUser = {
    avatarInitials: 'م س',
    fullName: 'مدير الأكاديمية',
    roleLabel: 'مدير المركز'
  }

  function logout() {
    window.location.hash = '/auth/login'
  }
  const sidebar = useSidebar()
  const st = $derived(sidebar.state)
</script>

<Sidebar.Root
  variant="sidebar"
  collapsible="icon"
  class="border-0 bg-sidebar text-sidebar-foreground shadow-2xl shadow-black/10 lg:shadow-none"
>
  <!-- Header -->
  <Sidebar.Header
    class="relative flex h-22 min-h-22 shrink-0 flex-row items-center justify-between border-b border-white/10 px-6 py-0 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-1 group-data-[collapsible=icon]:px-0"
  >
    {#if st !== 'collapsed'}
      <button
        type="button"
        onclick={() => navigate('/dashboard')}
        class="flex min-w-0 cursor-pointer shrink-0 items-center gap-3 text-right"
        aria-label="الصفحة الرئيسية"
      >
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sidebar-active text-sidebar-active-foreground shadow-inner"
        >
          <GraduationCap size={23} />
        </div>

        <div class="min-w-0 group-data-[collapsible=icon]:hidden">
          <div class="text-[15px] font-extrabold leading-6 tracking-tight text-white">
            مركز تدريب
          </div>

          <div class="mt-0.5 text-[10px] font-semibold leading-[1.7] text-sidebar-foreground/70">
            علوم الحاسب الآلي
            <br />
            وتكنولوجيا المعلومات واللغات
          </div>
        </div>
      </button>
    {/if}

    <Sidebar.Trigger
      class="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/75 transition hover:bg-white/10 hover:text-white lg:flex"
      aria-label="طي القائمة"
      title="طي القائمة"
    />

    <!-- Mobile close -->
    <Sidebar.Trigger
      class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/75 transition hover:bg-white/10 hover:text-white lg:hidden"
      aria-label="إغلاق القائمة"
      title="إغلاق القائمة"
    >
      <X size={18} />
    </Sidebar.Trigger>
  </Sidebar.Header>

  <!-- Navigation -->
  <Sidebar.Content class="min-h-0 flex-1 overflow-y-auto">
    <Sidebar.Group class="gap-0 px-0 py-0">
      <Sidebar.GroupLabel
        class="h-auto px-6 pb-2 pt-8 text-[10px] font-extrabold tracking-[.16em] text-sidebar-foreground/55 group-data-[collapsible=icon]:hidden"
      >
        مساحة العمل
      </Sidebar.GroupLabel>

      <Sidebar.GroupContent>
        <Sidebar.Menu class="gap-1.5 px-4 py-2">
          {#each navItems as item (item.id)}
            {@const isactive = isActive(item.href)}

            <Sidebar.MenuItem>
              <Sidebar.MenuButton
                isActive={isactive}
                title={item.label}
                onclick={() => navigate(item.href)}
                class="relative cursor-pointer flex h-auto min-h-15 w-full items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3 text-right text-sidebar-foreground/85 transition-all duration-150 hover:bg-white/[.07] hover:text-white data-[active=true]:bg-sidebar-active data-[active=true]:text-sidebar-active-foreground data-[active=true]:shadow-sm group-data-[collapsible=icon]:h-15! group-data-[collapsible=icon]:min-h-15! group-data-[collapsible=icon]:w-full! group-data-[collapsible=icon]:min-w-0! group-data-[collapsible=icon]:justify-center! group-data-[collapsible=icon]:gap-0! group-data-[collapsible=icon]:px-2! group-data-[collapsible=icon]:py-3!"
              >
                <!-- Icon -->
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl {isactive
                    ? 'bg-sidebar-active-foreground/10 text-sidebar-active-foreground'
                    : 'bg-white/5.5 text-sidebar-foreground/65 hover:bg-white/10 hover:text-white'}"
                >
                  <item.icon size={18} />
                </span>

                <!-- Label -->
                <span class="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                  <span class="block text-[13px] font-bold">
                    {item.label}
                  </span>

                  <span
                    class="mt-0.5 block text-[10px] {isactive
                      ? 'text-sidebar-active-foreground/75'
                      : 'text-sidebar-foreground/55'}"
                  >
                    {item.hint}
                  </span>
                </span>

                <!-- Active indicator -->
                {#if isactive}
                  <span
                    class="h-1.5 w-1.5 shrink-0 rounded-full bg-primary group-data-[collapsible=icon]:hidden"
                  ></span>
                {/if}
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  </Sidebar.Content>

  <!-- Academy Information -->
  <div
    class="mx-5 mb-5 rounded-2xl border border-white/10 bg-white/5.5 p-4 group-data-[collapsible=icon]:hidden"
  >
    <div class="flex items-center gap-2 text-sidebar-foreground">
      <span
        class="flex h-7 w-7 items-center justify-center rounded-lg bg-sidebar-active/15 text-sidebar-foreground"
      >
        <Building2 size={14} />
      </span>

      <span class="text-[11px] font-bold">
        {centerName}
      </span>
    </div>

    <p class="mt-2 text-[10px] leading-5 text-sidebar-foreground/60">
      لوحة موحدة لإدارة المتدربين والبرامج والحجوزات.
    </p>
  </div>

  <!-- User Footer -->
  <Sidebar.Footer class="shrink-0 border-t border-white/10 p-4">
    <div
      class="flex items-center gap-3 rounded-xl px-2 py-2 group-data-[collapsible=icon]:justify-center"
    >
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-sidebar-active text-[12px] font-extrabold text-sidebar-active-foreground"
      >
        {currentUser.avatarInitials}
      </div>

      <div class="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
        <div class="truncate text-[11px] font-bold text-white">
          {currentUser.fullName}
        </div>

        <div class="mt-0.5 truncate text-[10px] text-sidebar-foreground/60">
          {currentUser.roleLabel}
        </div>
      </div>

      <button
        type="button"
        onclick={logout}
        title="تسجيل الخروج"
        aria-label="تسجيل الخروج"
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/65 transition hover:bg-white/10 hover:text-white group-data-[collapsible=icon]:hidden"
      >
        <LogOut size={16} />
      </button>
    </div>
  </Sidebar.Footer>
</Sidebar.Root>
