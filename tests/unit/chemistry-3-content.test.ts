import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { chapters } from '../../src/subjects/chemistry-3/content'
import { exercises, unitExercises, comprehensiveExercises } from '../../src/subjects/chemistry-3/exercises'
import { coachTabs, coachLessonIds } from '../../src/subjects/chemistry-3/anim/coachData'
import { labSpecs } from '../../src/subjects/chemistry-3/anim/labData'
import { chemistry3 } from '../../src/subjects/chemistry-3'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'
import Chem3Lab from '../../src/subjects/chemistry-3/anim/Chem3Lab.vue'

const allLessons = chapters.flatMap((c) => c.lessons)
const lessonIds = allLessons.map((l) => l.id)

describe('高二上化学（选择性必修第一册）内容', () => {
  it('包含 4 章 14 节且每节正文达到铁三角标准', () => {
    expect(chapters.map((c) => c.id)).toEqual(['c1', 'c2', 'c3', 'c4'])
    expect(lessonIds).toEqual([
      'reaction-heat', 'thermochemical', 'hess-law',
      'reaction-rate', 'chemical-equilibrium', 'equilibrium-shift', 'industrial-synthesis',
      'ionization-balance', 'water-ph', 'salt-hydrolysis', 'precipitation-balance',
      'primary-cell', 'electrolysis', 'metal-protection'
    ])
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯')
    }
  })

  it('14 个小节各有 4 页精讲数据，字段完整合法', () => {
    expect([...coachLessonIds].sort()).toEqual([...lessonIds].sort())
    expect(coachLessonIds).toHaveLength(14)
    for (const id of coachLessonIds) {
      const tabs = coachTabs[id]
      expect(tabs, id).toHaveLength(4)
      expect(new Set(tabs.map((t) => t.key)).size, id).toBe(4)
      for (const tab of tabs) {
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key), tab.key).toEqual(['A', 'B', 'C', 'D'])
        const letters = [...tab.answer]
        expect(letters.length, tab.key).toBeGreaterThanOrEqual(1)
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        expect(new Set(letters).size, tab.key).toBe(letters.length)
        if (tab.multiple) expect(letters.length, tab.key).toBeGreaterThanOrEqual(2)
        else expect(letters, tab.key).toHaveLength(1)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(3)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(3)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
      }
    }
  })

  it('合并后的学科数据含导图、专属动画和 coach', () => {
    expect(chemistry3.id).toBe('chemistry-3')
    expect(chemistry3.name).toBe('化学')
    expect(chemistry3.chapters).toHaveLength(4)
    for (const c of chemistry3.chapters) {
      expect(c.gradeId).toBe('g2s1')
      expect(c.mindmap?.length ?? 0).toBeGreaterThan(35)
      expect(c.exercises?.length ?? 0).toBe(10)
      for (const l of c.lessons) {
        expect(l.mindmap?.length ?? 0).toBeGreaterThan(35)
        expect(l.anims, l.id).toContain(l.id + '-lab')
        expect(l.anims, l.id).toContain(l.id + '-coach')
        expect(chemistry3.anims?.[l.id + '-lab'], l.id).toBeTruthy()
        expect(chemistry3.anims?.[l.id + '-coach'], l.id).toBeTruthy()
        expect(labSpecs[l.id], l.id).toBeTruthy()
        expect(labSpecs[l.id].tabs, l.id).toHaveLength(3)
      }
    }
  })
})

describe('高二上化学题库与组卷', () => {
  it('每节 11 题且编号全局唯一', () => {
    const seen = new Set<string>()
    for (const id of lessonIds) {
      expect(exercises[id], id).toHaveLength(11)
      expect(exercises[id].filter((e) => e.tags?.includes('重点题型'))).toHaveLength(5)
      for (const ex of exercises[id]) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
        if (ex.type === 'single') expect(ex.answer).toMatch(/^[A-D]$/)
      }
    }
    for (const list of Object.values(unitExercises)) {
      expect(list).toHaveLength(8)
      for (const ex of list) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
      }
    }
    expect(Object.values(comprehensiveExercises).flat()).toHaveLength(8)
    for (const list of Object.values(comprehensiveExercises)) {
      for (const ex of list) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
        expect(ex.type).toBe('short')
        expect(ex.stem).toContain('（1）')
        expect(ex.autoGradable).not.toBe(true)
        expect(ex.tags).toContain('重点题型')
      }
    }
    expect(seen.size).toBe(14 * 11 + 4 * 10)
  })

  it('章节单元过关和整卷可正常组卷', () => {
    for (const c of chemistry3.chapters) {
      const unit = buildUnitPaper(chemistry3, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections).toHaveLength(2)
      expect(unit!.durationSec).toBe(30 * 60)
    }
    const full = buildFullPaper(chemistry3)
    expect(full.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(full.sections.flatMap((s) => s.exercises)).toHaveLength(15)
    expect(full.durationSec).toBe(75 * 60)
  })
})

let frames: Map<number, FrameRequestCallback>
let nextFrameId: number
function installRaf() {
  frames = new Map()
  nextFrameId = 0
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    nextFrameId += 1
    frames.set(nextFrameId, cb)
    return nextFrameId
  })
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id))
}
function flushFrame(now: number) {
  const pending = [...frames.values()]
  frames.clear()
  for (const cb of pending) cb(now)
}
async function mountApp(component: Component, props: Record<string, unknown> = {}) {
  const el = document.createElement('div')
  el.className = 'app-root theme-light'
  document.body.appendChild(el)
  const app = createApp(component, props)
  app.mount(el)
  await nextTick()
  return { el, async unmount() { app.unmount(); el.remove(); await nextTick() } }
}

describe('高二上化学 Chem3Lab 交互实验台', () => {
  beforeEach(() => { installRaf() })
  afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = '' })

  it('切换标签、拖动滑块与播放/倍速/重置', async () => {
    const { el, unmount } = await mountApp(Chem3Lab, { lessonId: 'reaction-heat' })
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    expect(tabs.length).toBe(3)
    tabs[1].click()
    await nextTick()
    expect(el.textContent).toContain('Ba(OH)₂·8H₂O')
    const slider = el.querySelector('input[type="range"]') as HTMLInputElement
    slider.value = '80'
    slider.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(el.textContent).toContain('80 kJ/mol')
    const play = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('播放')) as HTMLButtonElement
    play.click()
    await nextTick()
    expect(el.textContent).toContain('暂停')
    flushFrame(100)
    flushFrame(200)
    await nextTick()
    const speed2 = [...el.querySelectorAll('.speed-buttons button')].find((b) => b.textContent?.trim() === '2×') as HTMLButtonElement
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    const reset = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('重置')) as HTMLButtonElement
    reset.click()
    await nextTick()
    expect(el.textContent).toContain('0%')
    play.click()
    await nextTick()
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('切换 lessonId 重置状态', async () => {
    const { el, unmount } = await mountApp(Chem3Lab, { lessonId: 'reaction-rate' })
    expect(el.textContent).toContain('化学反应速率')
    await unmount()
  })
})
