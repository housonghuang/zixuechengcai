import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, ref, type Component } from 'vue'
import { chapters } from '../../src/subjects/chemistry-2/content'
import { equations } from '../../src/subjects/chemistry-2/equations'
import { coachTabs, coachLessonIds } from '../../src/subjects/chemistry-2/anim/coachData'
import { exercises } from '../../src/subjects/chemistry-2/exercises'
import { exercisesExtra } from '../../src/subjects/chemistry-2/exercisesExtra'
import { exercisesHard } from '../../src/subjects/chemistry-2/exercisesHard'
import { exercisesCoach } from '../../src/subjects/chemistry-2/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/chemistry-2/exercisesComprehensive'
import { chapterExercises } from '../../src/subjects/chemistry-2/chapterExercises'
import { chemistry2 } from '../../src/subjects/chemistry-2'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'
import type { Exercise } from '../../src/core/types'
import SulfurLab from '../../src/subjects/chemistry-2/anim/SulfurLab.vue'
import NitrogenValence from '../../src/subjects/chemistry-2/anim/NitrogenValence.vue'
import ReactionEnergy from '../../src/subjects/chemistry-2/anim/ReactionEnergy.vue'
import RateLimit from '../../src/subjects/chemistry-2/anim/RateLimit.vue'
import OrganicLab from '../../src/subjects/chemistry-2/anim/OrganicLab.vue'

const allLessons = chapters.flatMap((c) => c.lessons)
const lessonIds = allLessons.map((l) => l.id)

describe('高一下化学（必修第二册）内容', () => {
  it('包含 4 章 12 节且每节正文达到铁三角标准', () => {
    expect(chapters.map((c) => c.id)).toEqual(['ch5', 'ch6', 'ch7', 'ch8'])
    expect(chapters).toHaveLength(4)
    expect(lessonIds).toEqual([
      'sulfur', 'nitrogen', 'nonmetal-materials',
      'energy-change', 'rate-limit',
      'organic-basics', 'ethylene-polymers', 'ethanol-acetic', 'nutrients',
      'resources', 'chemicals-use', 'environment'
    ])
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯')
    }
  })

  it('equations.ts 的分子方程式全部出现在对应小节正文中', () => {
    for (const [id, pairs] of Object.entries(equations)) {
      const lesson = allLessons.find((l) => l.id === id)
      expect(lesson, id).toBeTruthy()
      expect(pairs.length, id).toBeGreaterThan(0)
      for (const pair of pairs) {
        expect(lesson!.body, id + ': ' + pair.molecular).toContain(pair.molecular)
        expect(pair.ionic.length, id).toBeGreaterThan(0)
      }
    }
  })

  it('12 个小节各有 4 页精讲数据，字段完整合法', () => {
    expect([...coachLessonIds].sort()).toEqual([...lessonIds].sort())
    expect(coachLessonIds).toHaveLength(12)
    let pages = 0
    for (const id of coachLessonIds) {
      const tabs = coachTabs[id]
      expect(tabs, id).toHaveLength(4)
      expect(new Set(tabs.map((t) => t.key)).size, id).toBe(4)
      for (const tab of tabs) {
        pages += 1
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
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
    expect(pages).toBe(48)
  })

  it('合并后的学科数据含导图、方程对照、动画和 coach', () => {
    expect(chemistry2.id).toBe('chemistry-2')
    expect(chemistry2.chapters).toHaveLength(4)
    for (const c of chemistry2.chapters) {
      expect(c.gradeId).toBe('g1s2')
      expect(c.mindmap?.length ?? 0).toBeGreaterThan(50)
      expect(c.exercises?.length ?? 0).toBe(8)
      for (const l of c.lessons) {
        expect(l.mindmap?.length ?? 0).toBeGreaterThan(50)
        expect(l.anims, l.id).toContain(l.id + '-coach')
        if (equations[l.id]) expect(l.equations?.length, l.id).toBeGreaterThan(0)
      }
    }
    expect(Object.keys(chemistry2.anims ?? {})).toEqual(
      expect.arrayContaining(['sulfur-lab', 'nitrogen-valence', 'reaction-energy', 'rate-limit', 'methane-lab', 'ethylene-lab', 'ethanol-lab', 'nutrient-lab'])
    )
    expect(chemistry2.anims?.['sulfur-coach']).toBeTruthy()
  })
})

describe('高一化学（必修第二册）题库', () => {
  it('题目编号全局唯一且题型字段合法', () => {
    const sources: Array<[Record<string, Exercise[]>, number]> = [
      [exercises, 1], [exercisesExtra, 2], [exercisesHard, 3], [exercisesCoach, 4], [exercisesComprehensive, 5]
    ]
    const seen = new Set<string>()
    for (const [src, idx] of sources) {
      for (const [lessonId, list] of Object.entries(src)) {
        expect(lessonIds).toContain(lessonId)
        for (const ex of list) {
          expect(seen.has(ex.id), ex.id).toBe(false)
          seen.add(ex.id)
          expect(ex.stem.length, ex.id).toBeGreaterThan(5)
          expect(ex.answer.length, ex.id).toBeGreaterThan(0)
          expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
          if (ex.type === 'single' || ex.type === 'multiple') {
            expect(ex.options!.length, ex.id).toBeGreaterThanOrEqual(4)
            expect(ex.options!.length, ex.id).toBeLessThanOrEqual(5)
            const letters = [...ex.answer]
            expect(letters.every((ch) => /^[A-E]$/.test(ch)), ex.id).toBe(true)
            if (ex.type === 'multiple') expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
            else expect(letters, ex.id).toHaveLength(1)
          }
          if (ex.type === 'judge') expect(['对', '错'], ex.id).toContain(ex.answer)
        }
        if (idx === 4) {
          for (const ex of list) expect(ex.tags).toContain('重点题型')
        }
      }
    }
    for (const list of Object.values(chapterExercises)) {
      for (const ex of list) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
      }
    }
    expect(seen.size).toBe(48 + 48 + 24 + 48 + 8 + 32)
  })

  it('每节有 4 道重点题型，综合题均为多问且带重点标签', () => {
    for (const id of lessonIds) {
      expect(exercises[id], id).toHaveLength(4)
      expect(exercisesExtra[id], id).toHaveLength(4)
      expect(exercisesHard[id], id).toHaveLength(2)
      expect(exercisesCoach[id], id).toHaveLength(4)
      expect(exercisesCoach[id].every((e) => e.tags?.includes('重点题型'))).toBe(true)
      const merged = chemistry2.exercises?.[id]?.find((e) => e.id === id + '-c4')
      expect(merged?.autoGradable, id).toBe(true)
    }
    expect(Object.values(exercisesComprehensive).flat()).toHaveLength(8)
    for (const list of Object.values(exercisesComprehensive)) {
      for (const ex of list) {
        expect(ex.type).toBe('short')
        expect(ex.stem).toContain('（1）')
        expect(ex.autoGradable).not.toBe(true)
        expect(ex.tags).toContain('重点题型')
      }
    }
  })

  it('章节单元过关和整卷可正常组卷', () => {
    for (const c of chemistry2.chapters) {
      const unit = buildUnitPaper(chemistry2, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections).toHaveLength(2)
      expect(unit!.durationSec).toBe(30 * 60)
    }
    const full = buildFullPaper(chemistry2)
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

describe('化学（高一下）专用动画组件', () => {
  beforeEach(() => { installRaf() })
  afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = '' })

  it('SulfurLab 切换试剂与步骤显示对应现象', async () => {
    const { el, unmount } = await mountApp(SulfurLab)
    expect(el.textContent).toContain('品红褪色')
    const btns = [...el.querySelectorAll('button')]
    btns.find((b) => b.textContent?.includes('Cu 与浓硫酸'))!.click()
    await nextTick()
    expect(el.textContent).toContain('Cu + 2H₂SO₄(浓)')
    btns.find((b) => b.textContent?.includes('SO₄²⁻ 检验'))!.click()
    await nextTick()
    expect(el.textContent).toContain('Ba²⁺ + SO₄²⁻')
    await unmount()
  })

  it('NitrogenValence 点击价态节点更新信息', async () => {
    const { el, unmount } = await mountApp(NitrogenValence)
    expect(el.textContent).toContain('NO₂')
    const circles = [...el.querySelectorAll('g')].filter((g) => g.querySelector('circle'))
    circles.find((g) => g.textContent?.includes('NH₃'))!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(el.textContent).toContain('极易溶于水')
    await unmount()
  })

  it('OrganicLab 按 mode 渲染并切换选项', async () => {
    for (const mode of ['methane', 'ethylene', 'ethanol', 'nutrient']) {
      const { el, unmount } = await mountApp(OrganicLab, { mode })
      expect(el.querySelectorAll('.tabs button').length).toBeGreaterThanOrEqual(2)
      const firstCase = el.querySelector('.picks.opts button') as HTMLButtonElement
      firstCase.click()
      await nextTick()
      await unmount()
    }
  })

  it('ReactionEnergy 播放、切换倍速、重置与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(ReactionEnergy)
    const play = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('演示')) as HTMLButtonElement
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

  it('RateLimit 调节条件与播放倍速', async () => {
    const { el, unmount } = await mountApp(RateLimit)
    const slider = el.querySelector('input[type="range"]') as HTMLInputElement
    slider.value = '4'
    slider.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(el.textContent).toContain('4.0 mol/L')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs.find((b) => b.textContent?.trim() === '催化剂')!.click()
    await nextTick()
    const catBtn = [...el.querySelectorAll('.picks button')].find((b) => b.textContent?.includes('加入催化剂')) as HTMLButtonElement
    catBtn.click()
    await nextTick()
    expect(el.textContent).toContain('3×')
    const play = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('演示')) as HTMLButtonElement
    play.click()
    await nextTick()
    flushFrame(100)
    await unmount()
    expect(frames.size).toBe(0)
  })
})
