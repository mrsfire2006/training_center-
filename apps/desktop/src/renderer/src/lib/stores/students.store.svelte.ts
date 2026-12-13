import type { ReadStudent } from '@training-center/shared'

export const studentsStore = $state({
  students: [] as ReadStudent[],

  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0
  },

  isLoading: false
})
