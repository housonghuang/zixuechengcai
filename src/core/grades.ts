export interface Grade {
  id: string
  name: string
  short: string
}

export const DEFAULT_GRADE = 'g1s1'

export const grades: Grade[] = [
  { id: 'g6s1', name: '六年级上册', short: '六年级上' },
  { id: 'g6s2', name: '六年级下册', short: '六年级下' },
  { id: 'g7s1', name: '七年级上学期', short: '七年级上' },
  { id: 'g7s2', name: '七年级下学期', short: '七年级下' },
  { id: 'g8s1', name: '八年级上学期', short: '八年级上' },
  { id: 'g8s2', name: '八年级下学期', short: '八年级下' },
  { id: 'g9s1', name: '九年级上学期', short: '九年级上' },
  { id: 'g9s2', name: '九年级下学期', short: '九年级下' },
  { id: 'g1s1', name: '高一上学期', short: '高一上' },
  { id: 'g1s2', name: '高一下学期', short: '高一下' },
  { id: 'g2s1', name: '高二上学期', short: '高二上' },
  { id: 'g2s2', name: '高二下学期', short: '高二下' },
  { id: 'g3s1', name: '高三上学期', short: '高三上' },
  { id: 'g3s2', name: '高三下学期', short: '高三下' }
]

export function getGrade(id: string) {
  return grades.find((g) => g.id === id)
}

export function isGrade(id: string) {
  return grades.some((g) => g.id === id)
}
