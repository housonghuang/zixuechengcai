import { reactive } from 'vue'
import type { Exercise, ExerciseType } from '../types'

export interface WrongRecord {
  id: string
  gradeId?: string
  subjectId: string
  chapterId: string
  lessonId: string
  lessonTitle: string
  type: ExerciseType
  stem: string
  options?: string[]
  answer: string
  analysis?: string
  source?: string
  userAnswer: string
  wrongCount: number
  correctCount: number
  mastered: boolean
  createdAt: number
  lastWrongAt: number
  lastReviewedAt?: number
  /** 难度：1 基础，2 中档，3 拔高 */
  difficulty?: 1 | 2 | 3
  /** 知识点标签 */
  tags?: string[]
}

export interface ExerciseContext {
  gradeId?: string
  subjectId: string
  chapterId: string
  lessonId?: string
  lessonTitle?: string
}

interface Store {
  version: 1
  items: WrongRecord[]
}

/**
 * 键名带版本：以后结构升级时改成 v2，并在这里做迁移。
 * 版本更新本身不会清除 localStorage。
 */
const KEY = 'zixue:v1:wrongbook'

function emptyStore(): Store {
  return { version: 1, items: [] }
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyStore()
    const data = JSON.parse(raw)
    if (Array.isArray(data)) return { version: 1, items: data }
    if (data && Array.isArray(data.items)) return { version: 1, items: data.items }
    return emptyStore()
  } catch {
    return emptyStore()
  }
}

const state = reactive<Store>(load())

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: 1, items: state.items }))
  } catch (e) {
    console.warn('错题本保存失败，可能是存储空间不足', e)
  }
}

export function useWrongBook() {
  return state
}

export function recordWrong(ex: Exercise, ctx: ExerciseContext, userAnswer: string) {
  const now = Date.now()
  const existing = state.items.find((it) => it.id === ex.id)
  if (existing) {
    existing.wrongCount += 1
    existing.userAnswer = userAnswer
    existing.lastWrongAt = now
    existing.mastered = false
    if (ex.tags?.length) existing.tags = ex.tags
  } else {
    state.items.unshift({
      id: ex.id,
      gradeId: ctx.gradeId ?? 'g1s1',
      subjectId: ctx.subjectId,
      chapterId: ctx.chapterId,
      lessonId: ctx.lessonId ?? 'unit',
      lessonTitle: ctx.lessonTitle ?? '单元过关练习',
      type: ex.type,
      stem: ex.stem,
      options: ex.options,
      answer: ex.answer,
      analysis: ex.analysis,
      source: ex.source,
      difficulty: ex.difficulty,
      tags: ex.tags,
      userAnswer,
      wrongCount: 1,
      correctCount: 0,
      mastered: false,
      createdAt: now,
      lastWrongAt: now
    })
  }
  persist()
}

export function recordReview(id: string, correct: boolean) {
  const item = state.items.find((it) => it.id === id)
  if (!item) return
  item.lastReviewedAt = Date.now()
  if (correct) {
    item.correctCount += 1
  } else {
    item.wrongCount += 1
    item.lastWrongAt = Date.now()
    item.mastered = false
  }
  persist()
}

export function setMastered(id: string, mastered: boolean) {
  const item = state.items.find((it) => it.id === id)
  if (!item) return
  item.mastered = mastered
  persist()
}

export function removeWrong(id: string) {
  const idx = state.items.findIndex((it) => it.id === id)
  if (idx >= 0) {
    state.items.splice(idx, 1)
    persist()
  }
}

export function clearWrongBook() {
  state.items.splice(0, state.items.length)
  persist()
}

export function exportWrongBook(): string {
  return JSON.stringify(
    { version: 1, exportedAt: new Date().toISOString(), items: state.items },
    null,
    2
  )
}

export function importWrongBook(json: string): { added: number; merged: number } {
  const data = JSON.parse(json)
  const items: any[] = Array.isArray(data) ? data : data.items
  if (!Array.isArray(items)) throw new Error('格式不正确')

  let added = 0
  let merged = 0

  for (const raw of items) {
    if (!raw || !raw.id || !raw.stem) continue
    const rec: WrongRecord = {
      id: raw.id,
      gradeId: raw.gradeId ?? 'g1s1',
      subjectId: raw.subjectId ?? 'chemistry',
      chapterId: raw.chapterId ?? '',
      lessonId: raw.lessonId ?? '',
      lessonTitle: raw.lessonTitle ?? '',
      type: raw.type ?? 'single',
      stem: raw.stem,
      options: raw.options,
      answer: raw.answer ?? '',
      analysis: raw.analysis,
      source: raw.source,
      difficulty: raw.difficulty,
      userAnswer: raw.userAnswer ?? '',
      wrongCount: raw.wrongCount ?? 1,
      correctCount: raw.correctCount ?? 0,
      mastered: Boolean(raw.mastered),
      createdAt: raw.createdAt ?? Date.now(),
      lastWrongAt: raw.lastWrongAt ?? Date.now()
    }
    const existing = state.items.find((it) => it.id === rec.id)
    if (existing) {
      existing.wrongCount = Math.max(existing.wrongCount, rec.wrongCount)
      existing.correctCount = Math.max(existing.correctCount, rec.correctCount)
      existing.lastWrongAt = Math.max(existing.lastWrongAt, rec.lastWrongAt)
      existing.mastered = existing.mastered && rec.mastered
      merged += 1
    } else {
      state.items.push(rec)
      added += 1
    }
  }

  state.items.sort((a, b) => b.lastWrongAt - a.lastWrongAt)
  persist()
  return { added, merged }
}
