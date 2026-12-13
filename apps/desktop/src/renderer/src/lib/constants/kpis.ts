import type { NavPath } from './navigation'

export type KPIS = {
  label: string
  value: string
  note: string
  icon: string
  route: NavPath
  tone: string
}
