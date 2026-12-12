import { reactive } from 'vue'

export interface UnitResult {
  bestScore: number
  passed: boolean
  attempts: number
  lastAt: number
}

const KEY = 'zixue:v1:unit-results'

function load(): Record<string, UnitResult> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

const state = reactive<Record<string, UnitResult>>(load())

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore quota errors */
  }
}

export function useUnitResults() {
  return state
}

export function recordUnitResult(key: string, score: number, passed: boolean) {
  const prev = state[key]
  state[key] = {
    bestScore: Math.max(prev?.bestScore ?? 0, score),
    passed: Boolean(prev?.passed || passed),
    attempts: (prev?.attempts ?? 0) + 1,
    lastAt: Date.now()
  }
  persist()
}

/** 自评后更新成绩，不增加练习次数 */
export function updateUnitScore(key: string, score: number, passed: boolean) {
  const prev = state[key]
  state[key] = {
    bestScore: Math.max(prev?.bestScore ?? 0, score),
    passed: Boolean(prev?.passed || passed),
    attempts: prev?.attempts ?? 1,
    lastAt: Date.now()
  }
  persist()
}
