import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Ticket,
  ChartNoAxesColumn
} from '@lucide/svelte'

export const navItems = [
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

export type NavPath = (typeof navItems)[number]['href']

export const ROUTE_META: Record<string, string> = Object.fromEntries(
  navItems.map(({ href, label }) => [href, label])
)
