import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { chapters } from '../../src/subjects/chemistry-4/content'
import { exercises, unitExercises, comprehensiveExercises } from '../../src/subjects/chemistry-4/exercises'
import { coachTabs, coachLessonIds } from '../../src/subjects/chemistry-4/anim/coachData'
import { labSpecs } from '../../src/subjects/chemistry-4/anim/labData'
import { chemistry4 } from '../../src/subjects/chemistry-4'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'
import Chem4Lab from '../../src/subjects/chemistry-4/anim/Chem4Lab.vue'

const allLessons = chapters.flatMap((c) => c.lessons)
const lessonIds = allLessons.map((l) => l.id)

describe('高二下化学（选择性必修第二、三册）内容', () => {
  it('包含 8 章 19 节且每节正文达到铁三角标准', () => {
    expect(chapters.map((c) => c.id)).toEqual(['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'])
    expect(lessonIds).toEqual([
      'atomic-structure', 'periodic-properties',
      'covalent-bond', 'molecular-shape', 'molecular-properties',
      'crystal-basics', 'molecular-covalent-crystal', 'metal-ionic-crystal',
      'organic-structure', 'organic-research',
      'alkanes', 'alkenes-alkynes', 'aromatic-hydrocarbons',
      'haloalkanes', 'alcohols-phenols', 'aldehydes-ketones', 'carboxylic-acids',
      'biomacromolecules', 'synthetic-polymers'
    ])
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯')
    }
  })

  it('19 个小节各有 4 页精讲数据，字段完整合法', () => {
    expect([...coachLessonIds].sort()).toEqual([...lessonIds].sort())
    expect(coachLessonIds).toHaveLength(19)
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
    expect(chemistry4.id).toBe('chemistry-4')
    expect(chemistry4.name).toBe('化学')
    expect(chemistry4.chapters).toHaveLength(8)
    for (const c of chemistry4.chapters) {
      expect(c.gradeId).toBe('g2s2')
      expect(c.mindmap?.length ?? 0).toBeGreaterThan(35)
      expect(c.exercises?.length ?? 0).toBe(10)
      for (const l of c.lessons) {
        expect(l.mindmap?.length ?? 0).toBeGreaterThan(35)
        expect(l.anims, l.id).toContain(l.id + '-lab')
        expect(l.anims, l.id).toContain(l.id + '-coach')
        expect(chemistry4.anims?.[l.id + '-lab'], l.id).toBeTruthy()
        expect(chemistry4.anims?.[l.id + '-coach'], l.id).toBeTruthy()
        expect(labSpecs[l.id], l.id).toBeTruthy()
        expect(labSpecs[l.id].tabs, l.id).toHaveLength(3)
      }
    }
  })
})

describe('高二下化学题库与组卷', () => {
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
    expect(Object.values(comprehensiveExercises).flat()).toHaveLength(16)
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
    expect(seen.size).toBe(19 * 11 + 8 * 10)
  })

  it('章节单元过关和整卷可正常组卷', () => {
    for (const c of chemistry4.chapters) {
      const unit = buildUnitPaper(chemistry4, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections).toHaveLength(2)
      expect(unit!.durationSec).toBe(30 * 60)
    }
    const full = buildFullPaper(chemistry4)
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

describe('高二下化学 Chem4Lab 交互实验台', () => {
  beforeEach(() => { installRaf() })
  afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = '' })

  it('四种场景均可渲染并支持标签、滑块、播放/倍速/重置', async () => {
    for (const lessonId of ['atomic-structure', 'covalent-bond', 'crystal-basics', 'alkanes']) {
      const { el, unmount } = await mountApp(Chem4Lab, { lessonId })
      const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
      expect(tabs.length, lessonId).toBe(3)
      tabs[2].click()
      await nextTick()
      const slider = el.querySelector('input[type="range"]') as HTMLInputElement
      slider.value = slider.max
      slider.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()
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
    }
  })
})
