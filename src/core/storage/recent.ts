import { ref } from 'vue'

export interface RecentItem {
  gradeId: string
  subjectId: string
  subjectName: string
  chapterId: string
  chapterTitle: string
  lessonId: string
  title: string
  at: number
}

const KEY = 'zixue:v1:recent'

function load(): RecentItem[] {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

const state = ref<RecentItem[]>(load())

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state.value))
  } catch {
    /* ignore */
  }
}

export function useRecent() {
  return state
}

export function recordRecent(item: Omit<RecentItem, 'at'>) {
  const at = Date.now()
  const rest = state.value.filter(
    (x) =>
      !(
        x.subjectId === item.subjectId &&
        x.chapterId === item.chapterId &&
        x.lessonId === item.lessonId
      )
  )
  state.value = [{ ...item, at }, ...rest].slice(0, 12)
  persist()
}
