import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type Component } from 'vue'
import ChemCoach from '../../src/subjects/chemistry/anim/ChemCoach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/chemistry/anim/coachData'
import SodiumWater from '../../src/subjects/chemistry/anim/SodiumWater.vue'
import SolutionPrep from '../../src/subjects/chemistry/anim/SolutionPrep.vue'
import ColorChange from '../../src/subjects/chemistry/anim/ColorChange.vue'
import ReactionPlayer from '../../src/subjects/chemistry/anim/ReactionPlayer.vue'
import Thermite from '../../src/subjects/chemistry/anim/Thermite.vue'
import IronNitric from '../../src/subjects/chemistry/anim/IronNitric.vue'
import BondFormation from '../../src/subjects/chemistry/anim/BondFormation.vue'
import ChlorinePrep from '../../src/subjects/chemistry/anim/ChlorinePrep.vue'
import { chapters } from '../../src/subjects/chemistry/content'
import { equations } from '../../src/subjects/chemistry/equations'
import { reactions } from '../../src/subjects/chemistry/reactions'
import { exercisesCoach } from '../../src/subjects/chemistry/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/chemistry/exercisesComprehensive'
import { chemistry } from '../../src/subjects/chemistry'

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
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    frames.delete(id)
  })
}

function flushFrame(now: number) {
  const pending = [...frames.values()]
  frames.clear()
  for (const cb of pending) cb(now)
}

function findButton(el: Element, text: string): HTMLButtonElement {
  const buttons = [...el.querySelectorAll('button')]
  const btn =
    buttons.find((b) => b.textContent?.trim() === text) ??
    buttons.find((b) => b.textContent?.trim().includes(text))
  if (!btn) throw new Error(`未找到按钮：${text}`)
  return btn as HTMLButtonElement
}

function findButtonStartingWith(el: Element, prefix: string): HTMLButtonElement {
  const btn = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith(prefix))
  if (!btn) throw new Error(`未找到按钮前缀：${prefix}`)
  return btn as HTMLButtonElement
}

function speedTexts(el: Element) {
  return [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
}

async function mountApp(component: Component, props: Record<string, unknown> = {}) {
  const el = document.createElement('div')
  el.className = 'app-root theme-light'
  document.body.appendChild(el)
  const app = createApp(component, props)
  app.mount(el)
  await nextTick()
  return {
    el,
    async unmount() {
      app.unmount()
      el.remove()
      await nextTick()
    }
  }
}

const referenceLessons = new Set(['mol', 'iron-triangle', 'iron-acid-base'])
const appendixLessons = new Set(['periodic-table', 'element-names', 'atomic-mass'])
const allLessons = chapters.flatMap((c) => c.lessons)
const nonReferenceIds = allLessons
  .filter((l) => !referenceLessons.has(l.id) && !appendixLessons.has(l.id))
  .map((l) => l.id)

const AUTO_GRADABLE_C4 = new Set([
  'classification-c4',
  'ions-c4',
  'redox-c4',
  'sodium-c4',
  'sodium-amount-c4',
  'chlorine-c4',
  'chlorine-water-c4',
  'solution-prep-c4',
  'feoh2-c4',
  'iron-experiment-c4',
  'metals-c4'
])

function stubSvgPathMethods() {
  const proto = window.SVGElement.prototype as unknown as {
    getTotalLength?: () => number
    getPointAtLength?: (distance: number) => { x: number; y: number }
  }
  if (typeof proto.getTotalLength !== 'function') proto.getTotalLength = () => 100
  if (typeof proto.getPointAtLength !== 'function') {
    proto.getPointAtLength = () => ({ x: 10, y: 20 })
  }
}

beforeEach(() => {
  installRaf()
  stubSvgPathMethods()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高一上化学通用例题精讲数据', () => {
  it('15 个非参考小节各有 4 个标签页，题干、选项、答案与方法完整', () => {
    expect([...coachLessonIds].sort()).toEqual([...nonReferenceIds].sort())
    expect(coachLessonIds).toHaveLength(15)
    let pages = 0
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(4)
      const keys = new Set(tabs.map((t) => t.key))
      expect(keys.size, lessonId).toBe(4)
      for (const tab of tabs) {
        pages += 1
        expect(tab.label.length, `${lessonId}/${tab.key}`).toBeGreaterThan(0)
        expect(tab.title.length, tab.key).toBeGreaterThan(0)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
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
    expect(pages).toBe(60)
  })

  it('15 个小节正文均已扩写，含典型例题、易错/高考标记和精讲指引', () => {
    for (const id of nonReferenceIds) {
      const lesson = allLessons.find((l) => l.id === id)!
      expect(lesson.body.length, id).toBeGreaterThan(1200)
      expect(lesson.body, id).toContain('典型例题')
      expect(lesson.body, id).toContain('📌')
      expect(lesson.body, id).toContain('> ⚠️')
      expect(lesson.body, id).toContain('> 🎯')
      const merged = chemistry.chapters.flatMap((c) => c.lessons).find((l) => l.id === id)!
      expect(merged.anims, id).toContain(`${id}-coach`)
      expect(chemistry.anims?.[`${id}-coach`], id).toBeTruthy()
    }
  })

  it('equations.ts 的分子方程式全部出现在对应小节正文中', () => {
    for (const [id, pairs] of Object.entries(equations)) {
      const lesson = allLessons.find((l) => l.id === id)
      expect(lesson, id).toBeTruthy()
      for (const pair of pairs) {
        expect(lesson!.body, `${id}: ${pair.molecular}`).toContain(pair.molecular)
      }
    }
    // 本次补充的方程对照
    expect(equations.redox.length).toBeGreaterThanOrEqual(4)
    expect(equations.chlorine.length).toBeGreaterThanOrEqual(2)
    expect(equations.metals.length).toBeGreaterThanOrEqual(4)
    expect(equations['iron-experiment'].length).toBeGreaterThanOrEqual(3)
  })

  it('每个小节新增 4 道重点题型，答案与选项格式合法并合并进学科题库', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...nonReferenceIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(4)
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(new RegExp(`^${lessonId}-c[1-4]$`))
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.stem.length, ex.id).toBeGreaterThan(5)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        expect(ex.analysis?.length ?? 0, ex.id).toBeGreaterThan(10)
        if (ex.type === 'single' || ex.type === 'multiple') {
          expect(ex.options, ex.id).toHaveLength(4)
          const letters = [...ex.answer]
          expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
          if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
          else expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
        }
      }
      const merged = chemistry.exercises?.[lessonId] ?? []
      expect(merged.some((e) => e.id === `${lessonId}-c1`), lessonId).toBe(true)
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(4)
      const c4 = list.find((e) => e.id === `${lessonId}-c4`)!
      expect(c4.type, lessonId).toBe('short')
      const mergedC4 = merged.find((e) => e.id === `${lessonId}-c4`)!
      if (AUTO_GRADABLE_C4.has(`${lessonId}-c4`)) {
        expect(mergedC4.autoGradable, mergedC4.id).toBe(true)
      } else {
        expect(mergedC4.autoGradable, mergedC4.id).not.toBe(true)
      }
    }
    expect(count).toBe(60)
  })

  it('综合题新增 5 道重点多问综合题，题库与动画数量统计正确', () => {
    const comp = Object.values(exercisesComprehensive).flat()
    expect(comp).toHaveLength(23)
    for (const id of [
      'chlorine-water-3',
      'flame-test-4',
      'iron-experiment-7',
      'atom-10',
      'bond-10'
    ]) {
      const ex = comp.find((e) => e.id === id)
      expect(ex, id).toBeTruthy()
      expect(ex!.tags, id).toContain('重点题型')
      expect(ex!.type, id).toBe('short')
      expect(ex!.answer.length, id).toBeGreaterThan(10)
      expect(ex!.analysis?.length ?? 0, id).toBeGreaterThan(30)
    }

    const practice = Object.values(chemistry.exercises ?? {}).flat()
    const unit = chemistry.chapters.flatMap((c) => c.exercises ?? [])
    expect(practice).toHaveLength(291)
    expect(unit).toHaveLength(43)
    expect(practice.length + unit.length).toBe(334)
    expect(practice.filter((e) => e.tags?.includes('重点题型'))).toHaveLength(119)

    expect(Object.keys(chemistry.anims ?? {})).toHaveLength(37)
    const referenced = new Set<string>()
    for (const c of chemistry.chapters) {
      for (const l of c.lessons) {
        const anims = l.anims ?? []
        expect(new Set(anims).size, l.id).toBe(anims.length)
        for (const a of anims) referenced.add(a)
      }
    }
    for (const a of referenced) expect(chemistry.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
  })
})

describe('ChemCoach 通用例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(ChemCoach, { lessonId: 'classification' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    // 错误作答：第 1 页答案为 C，选 A
    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('再想一想')

    // 改选正确选项 C
    findButtonStartingWith(el, 'C.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('回答正确：C')

    // 切换标签页清空作答与步骤
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    const steps = coachTabs.classification[1].steps
    expect(el.querySelector('.step.active')?.textContent).toContain(steps[0].slice(0, 8))
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(ChemCoach, { lessonId: 'classification' })
    const steps = coachTabs.classification[0].steps
    const activeStepText = () => el.querySelector('.step.active')?.textContent ?? ''

    // 1× 播放 40 帧（约 1.95 s）仍停在第 1 步
    findButton(el, '播放').click()
    await nextTick()
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(true)
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))

    // 重置后切换 2×，同样 40 帧推进到第 2 步
    findButton(el, '重置').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '播放').click()
    await nextTick()
    now = 1000
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))

    // 暂停清理 rAF
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(false)

    // 上一步 / 下一步 / 点击步骤
    findButton(el, '上一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[0].slice(0, 8))
    findButton(el, '下一步').click()
    await nextTick()
    expect(activeStepText()).toContain(steps[1].slice(0, 8))
    const stepEls = [...el.querySelectorAll('.step')] as HTMLElement[]
    stepEls[2].click()
    await nextTick()
    expect(activeStepText()).toContain(steps[2].slice(0, 8))

    // 播放中切换标签页：停止播放并重置到第 1 步
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    const nextSteps = coachTabs.classification[2].steps
    expect(activeStepText()).toContain(nextSteps[0].slice(0, 8))

    // 播放中卸载清理 rAF
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('切换 lessonId 时自动加载对应的新例题并重置状态', async () => {
    const Host = defineComponent({
      setup() {
        const id = ref('classification')
        const api = { id }
        ;(window as unknown as { __chemCoachHost?: typeof api }).__chemCoachHost = api
        return () => h(ChemCoach, { lessonId: id.value })
      }
    })
    const { el, unmount } = await mountApp(Host)
    const firstLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(firstLabel).toContain('例 1')
    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')).toBeTruthy()

    const host = (window as unknown as { __chemCoachHost: { id: { value: string } } }).__chemCoachHost
    host.id.value = 'redox'
    await nextTick()
    const nextLabel = el.querySelector('.tabs button')?.textContent ?? ''
    expect(nextLabel).not.toBe(firstLabel)
    expect(el.querySelector('.verdict')).toBeFalsy()
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    await unmount()
    delete (window as unknown as { __chemCoachHost?: unknown }).__chemCoachHost
  })
})

describe('旧动画补齐统一播放倍速与 rAF 清理', () => {
  it('所有带播放控制的旧动画均接入 PlaybackSpeedControl 与 scalePlaybackDelta', () => {
    const files = [
      'SodiumWater.vue',
      'SolutionPrep.vue',
      'ColorChange.vue',
      'ReactionPlayer.vue',
      'Thermite.vue',
      'IronNitric.vue',
      'BondFormation.vue',
      'ChlorinePrep.vue'
    ]
    for (const file of files) {
      const src = fs.readFileSync(
        path.join(process.cwd(), 'src/subjects/chemistry/anim', file),
        'utf8'
      )
      expect(src, file).toContain('PlaybackSpeedControl')
      expect(src, file).toContain('scalePlaybackDelta')
      expect(src, file).toContain('requestAnimationFrame')
      expect(src, file).toContain('cancelAnimationFrame')
      expect(src, file).toContain('onBeforeUnmount')
      expect(src, file).not.toMatch(/window\.setTimeout|window\.setInterval/)
    }
  })

  it('SodiumWater 支持暂停/重置、倍速自动播完并清理 rAF', async () => {
    const { el, unmount } = await mountApp(SodiumWater)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.textContent).toContain('点击“播放”观察现象')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    flushFrame(1000)
    flushFrame(1050)
    await nextTick()
    expect(el.textContent).toContain('① 浮在水面')

    findButton(el, '2×').click()
    await nextTick()
    let now = 1100
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.textContent).toContain('⑤ 溶液变红')

    findButton(el, '重置').click()
    await nextTick()
    expect(el.textContent).toContain('点击“播放”观察现象')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    flushFrame(2000)
    expect(el.textContent).toContain('① 浮在水面')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('SolutionPrep 由 setInterval 改为 rAF，支持倍速、暂停与手动切换步骤', async () => {
    const { el, unmount } = await mountApp(SolutionPrep)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    const activeIdx = () =>
      [...el.querySelectorAll('.stepbar .step')].findIndex((b) => b.classList.contains('on'))

    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 30; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(activeIdx()).toBeGreaterThan(0)

    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '重置').click()
    await nextTick()
    expect(activeIdx()).toBe(0)
    findButton(el, '下一步').click()
    await nextTick()
    expect(activeIdx()).toBe(1)
    findButton(el, '上一步').click()
    await nextTick()
    expect(activeIdx()).toBe(0)
    const stepBtns = [...el.querySelectorAll('.stepbar .step')] as HTMLButtonElement[]
    stepBtns[3].click()
    await nextTick()
    expect(activeIdx()).toBe(3)

    stepBtns[0].click()
    await nextTick()
    findButton(el, '自动播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('ColorChange 支持暂停/重置与倍速，播放中卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(ColorChange)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.stage-label')?.textContent).toContain('点击“播放”')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 40; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.stage-label')?.textContent).toContain('红褐色')

    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('.stage-label')?.textContent).toContain('点击“播放”')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('ReactionPlayer 支持倍速、暂停/重置、方程式切换与 rAF 清理', async () => {
    const { el, unmount } = await mountApp(ReactionPlayer, { reaction: reactions.feCu })
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.eq')?.classList.contains('show')).toBe(false)

    findButton(el, '显示普通方程式').click()
    await nextTick()
    expect(el.querySelector('.eq-inline')?.textContent).toBe(reactions.feCu.molecularEquation)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.eq')?.classList.contains('show')).toBe(true)

    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('.eq')?.classList.contains('show')).toBe(false)

    findButton(el, '播放').click()
    await nextTick()
    flushFrame(1000)
    flushFrame(1050)
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.eq')?.classList.contains('show')).toBe(false)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('Thermite 点燃后由 rAF 推进，支持倍速、重置与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(Thermite)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelector('.cap')?.textContent).toContain('点击播放')

    findButton(el, '点燃镁条').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('svg')?.classList.contains('finished')).toBe(true)
    expect(el.querySelector('.cap')?.textContent).toContain('反应完成')

    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('svg')?.classList.contains('finished')).toBe(false)
    expect(el.querySelector('.cap')?.textContent).toContain('点击播放')

    findButton(el, '点燃镁条').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('IronNitric 演示反应由 rAF 推进，支持倍速、重置与卸载清理 rAF', async () => {
    const { el, unmount } = await mountApp(IronNitric)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '演示反应').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 60; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('svg')?.classList.contains('done')).toBe(true)

    findButton(el, '重置').click()
    await nextTick()
    expect(el.querySelector('svg')?.classList.contains('done')).toBe(false)

    findButton(el, '演示反应').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('BondFormation 用 rAF 驱动成键进度，支持倍速、暂停、切换模式与卸载清理', async () => {
    const { el, unmount } = await mountApp(BondFormation)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '演示成键').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 16; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.textContent).toContain('Na⁺')

    findButton(el, '重置').click()
    await nextTick()
    expect(el.textContent).not.toContain('Na⁺')

    findButton(el, 'HCl').click()
    await nextTick()
    expect(el.textContent).not.toContain('δ+')
    findButton(el, '演示成键').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    flushFrame(1000)
    flushFrame(1050)
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '演示成键').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('ChlorinePrep 气流演示改为 rAF 虚线流动，支持倍速与卸载清理', async () => {
    const { el, unmount } = await mountApp(ChlorinePrep)
    expect(speedTexts(el)).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, '演示气流').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    expect(el.querySelector('.flowline')).toBeTruthy()
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 5; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    const offset = Number(el.querySelector('.flowline')?.getAttribute('stroke-dashoffset') ?? '0')
    expect(offset).toBeLessThan(0)

    findButton(el, '停止气流').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.flowline')).toBeFalsy()

    findButton(el, '演示气流').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('浅色主题覆盖', () => {
  it('化学专属 css 已为 ChemCoach 补充浅色覆盖', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/subjects/chemistry/anim/chemistry.css'), 'utf8')
    expect(css).toContain('.player.chem-coach .lc-diagram-body')
    expect(css).toContain('.player.chem-coach .lc-panel-on')
    expect(css).toContain('.player.chem-coach .lc-progress')
    expect(css).toContain('.player.chem-coach .cc-case-detail')
    expect(css).toContain('.player.chem-coach .lc-step-readout')
  })
})
