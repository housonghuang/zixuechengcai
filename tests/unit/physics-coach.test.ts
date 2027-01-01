import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type Component } from 'vue'
import LessonCoach from '../../src/subjects/physics/anim/LessonCoach.vue'
import { coachTabs, coachLessonIds } from '../../src/subjects/physics/anim/coachData'
import FreeFall from '../../src/subjects/physics/anim/FreeFall.vue'
import MotionGraph from '../../src/subjects/physics/anim/MotionGraph.vue'
import Pursuit from '../../src/subjects/physics/anim/Pursuit.vue'
import PaperTape from '../../src/subjects/physics/anim/PaperTape.vue'
import NewtonLawsComprehensiveCoach from '../../src/subjects/physics/anim/NewtonLawsComprehensiveCoach.vue'
import { chapters } from '../../src/subjects/physics/content'
import { exercisesCoach } from '../../src/subjects/physics/exercisesCoach'
import { physics } from '../../src/subjects/physics'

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

const referenceLessons = new Set([
  'newton-second',
  'newton-second-applications',
  'newton-laws-comprehensive'
])
const allLessons = chapters.flatMap((c) => c.lessons)
const nonReferenceIds = allLessons.filter((l) => !referenceLessons.has(l.id)).map((l) => l.id)

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('高一上物理通用例题精讲数据', () => {
  it('20 个非专题小节各有 3 个标签页，题干、选项、答案与方法完整', () => {
    expect(coachLessonIds.sort()).toEqual([...nonReferenceIds].sort())
    expect(coachLessonIds).toHaveLength(20)
    const keys = new Set<string>()
    for (const lessonId of coachLessonIds) {
      const tabs = coachTabs[lessonId]
      expect(tabs, lessonId).toHaveLength(3)
      for (const tab of tabs) {
        expect(keys.has(tab.key), `重复标签 key: ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        const p = tab.panel
        expect(p.title.length, tab.key).toBeGreaterThan(0)
        expect(p.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(p.options, tab.key).toHaveLength(4)
        expect(p.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        const letters = [...p.answer]
        expect(letters.length, tab.key).toBeGreaterThanOrEqual(1)
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        expect(new Set(letters).size, tab.key).toBe(letters.length)
        if (p.multiple) expect(letters.length, tab.key).toBeGreaterThanOrEqual(2)
        else expect(letters, tab.key).toHaveLength(1)
        expect(p.answerText.length, tab.key).toBeGreaterThan(0)
        expect(p.analysis.length, tab.key).toBeGreaterThan(30)
        expect(p.method.length, tab.key).toBeGreaterThan(15)
        expect(p.steps.length, tab.key).toBeGreaterThanOrEqual(3)
        expect(p.diagram, tab.key).toContain('<svg')
        expect(p.diagram, tab.key).toContain('</svg>')
        expect(p.wrongTip?.length, tab.key).toBeGreaterThan(0)
      }
    }
    expect(keys.size).toBe(60)
  })

  it('所有小节正文均指向对应的例题精讲', () => {
    for (const id of nonReferenceIds) {
      const lesson = allLessons.find((l) => l.id === id)!
      expect(lesson.body, id).toContain('典型例题')
      expect(lesson.anims, id).toContain(`${id}-coach`)
    }
  })

  it('每个小节新增 3 道重点题型，答案与选项格式合法', () => {
    expect(Object.keys(exercisesCoach).sort()).toEqual([...nonReferenceIds].sort())
    let count = 0
    for (const [lessonId, list] of Object.entries(exercisesCoach)) {
      expect(list, lessonId).toHaveLength(3)
      for (const ex of list) {
        count += 1
        expect(ex.id, lessonId).toMatch(new RegExp(`^${lessonId}-c[1-3]$`))
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        if (ex.type === 'single' || ex.type === 'multiple') {
          expect(ex.options, ex.id).toHaveLength(4)
          const letters = [...ex.answer]
          expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
          if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
          else expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
        }
      }
    }
    expect(count).toBe(60)
    // 新题已合并进学科题库
    for (const lessonId of nonReferenceIds) {
      const merged = physics.exercises?.[lessonId] ?? []
      expect(merged.some((e) => e.id === `${lessonId}-c1`), lessonId).toBe(true)
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, lessonId).toBeGreaterThanOrEqual(3)
    }
  })
})

describe('LessonCoach 通用例题精讲组件', () => {
  it('支持自测判对错、标签页切换与四档倍速', async () => {
    const { el, unmount } = await mountApp(LessonCoach, { lessonId: 'particle' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])

    // 错误作答
    findButtonStartingWith(el, 'B.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('再想一想')

    // 改选正确选项 AD
    findButtonStartingWith(el, 'B.').click()
    findButtonStartingWith(el, 'A.').click()
    findButtonStartingWith(el, 'D.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('回答正确：AD')

    // 切换标签页清空作答与步骤
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    expect(el.querySelector('.step.active')?.textContent).toContain('①')
    await unmount()
  })

  it('自动分步播放受倍速影响，暂停/重置/切换标签/卸载都会清理 rAF', async () => {
    const { el, unmount } = await mountApp(LessonCoach, { lessonId: 'particle' })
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
    expect(activeStepText()).toContain('①')

    // 重置后切换 2×，同样 40 帧推进到第 2 步
    findButton(el, '重置').click()
    await nextTick()
    expect(activeStepText()).toContain('①')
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
    expect(activeStepText()).toContain('②')

    // 暂停清理 rAF
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.lc-diagram-body')?.classList.contains('playing')).toBe(false)

    // 上一步 / 下一步 / 点击步骤
    findButton(el, '上一步').click()
    await nextTick()
    expect(activeStepText()).toContain('①')
    findButton(el, '下一步').click()
    await nextTick()
    expect(activeStepText()).toContain('②')
    const steps = [...el.querySelectorAll('.step')] as HTMLElement[]
    steps[2].click()
    await nextTick()
    expect(activeStepText()).toContain('③')

    // 播放中切换标签页：停止播放并重置到第 1 步
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(activeStepText()).toContain('①')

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
        const id = ref('particle')
        const api = { id }
        ;(window as unknown as { __coachHost?: typeof api }).__coachHost = api
        return () => h(LessonCoach, { lessonId: id.value })
      }
    })
    const { el, unmount } = await mountApp(Host)
    expect(el.querySelector('.tabs button')?.textContent).toContain('质点判断')
    findButtonStartingWith(el, 'B.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')).toBeTruthy()

    const host = (window as unknown as { __coachHost: { id: { value: string } } }).__coachHost
    host.id.value = 'weightlessness'
    await nextTick()
    expect(el.querySelector('.tabs button')?.textContent).toContain('超重与失重')
    expect(el.querySelector('.verdict')).toBeFalsy()
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    await unmount()
    delete (window as unknown as { __coachHost?: unknown }).__coachHost
  })
})

describe('牛顿运动定律综合应用 · 例 8 倾斜传送带双向', () => {
  it('可切换顺/逆时针、自测作答、播放倍速，并在切换/暂停/卸载时清理 rAF', async () => {
    const { el, unmount } = await mountApp(NewtonLawsComprehensiveCoach)
    expect(el.querySelectorAll('.tabs button')).toHaveLength(8)
    const tabBtns = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    expect(tabBtns[7].textContent).toContain('例 8')
    tabBtns[7].click()
    await nextTick()
    expect(el.querySelector('.qtitle')?.textContent).toContain('L = 16 m')
    expect(el.querySelector('.readout')?.textContent).toContain('全程 t = 4.0 s')

    // 自测：先错后对（多选 AB）
    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    findButtonStartingWith(el, 'B.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('AB')

    // 切换到逆时针：重置时间，全程 2 s，播放中切换方向会清理 rAF
    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '逆时针转动').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.readout')?.textContent).toContain('全程 t = 2.0 s')
    expect(el.querySelector('.readout')?.textContent).toContain('a = 10.0 m/s²')

    // 倍速推进与暂停/重置
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 20; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.querySelector('.readout')?.textContent).not.toContain('t = 0.00 s')
    findButton(el, '⏸ 暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '↺ 重置').click()
    await nextTick()
    expect(el.querySelector('.readout')?.textContent).toContain('t = 0.00 s')

    // 播放中卸载清理 rAF
    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('牛顿运动定律综合应用 · 例 7 叠放滑块推导顺序', () => {
  it('先隔离 B 给出加速度上限，再由临界加速度对整体求 F临', async () => {
    const { el, unmount } = await mountApp(NewtonLawsComprehensiveCoach)
    const tabBtns = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabBtns[6].click()
    await nextTick()
    const svgText = el.querySelector('svg')?.textContent ?? ''
    expect(svgText).toContain('a_B,max = 0.5μg')
    expect(svgText).toContain('F临 − 1.5μmg = 3m×0.5μg')
    expect(svgText).toContain('F临 = 3μmg')
    const rows = [...el.querySelectorAll('.row')].map((r) => r.textContent ?? '')
    const idxCap = rows.findIndex((t) => t.includes('① B 的加速度上限'))
    const idxCrit = rows.findIndex((t) => t.includes('② 临界力 F临 = 3μmg'))
    const idxTogether = rows.findIndex((t) => t.includes('③ 静止临界与一起加速'))
    expect(idxCap).toBeGreaterThanOrEqual(0)
    expect(idxCrit).toBeGreaterThan(idxCap)
    expect(idxTogether).toBeGreaterThan(idxCrit)
    findButton(el, 'F = 3μmg（临界）').click()
    await nextTick()
    expect(el.querySelector('.readout')?.textContent).toContain('恰好不相对滑动')
    expect(el.querySelector('.readout')?.textContent).toContain('a_B = 0.50 μg')
    await unmount()
  })
})

describe('第一至三章旧动画接入统一播放倍速与 rAF 清理', () => {
  it.each([
    ['FreeFall', FreeFall, '释放', '重置', 2],
    ['MotionGraph', MotionGraph, '播放', '重置', 2],
    ['Pursuit', Pursuit, '播放', '重置', 2]
  ] as const)('%s 支持播放/暂停/重置和四档倍速，播放中卸载清理 rAF', async (_name, component, playText, resetText) => {
    const { el, unmount } = await mountApp(component)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])

    findButton(el, playText).click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    flushFrame(1000)
    flushFrame(1050)
    flushFrame(1100)
    await nextTick()

    // 切到 2× 后立即生效
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)

    // 播放中可以暂停，暂停后不再有排队的帧
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    // 重置停止播放
    findButton(el, resetText).click()
    await nextTick()
    expect(frames.size).toBe(0)

    // 播放中卸载应取消 rAF
    findButton(el, playText).click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('PaperTape 由 setInterval 改为 rAF，支持倍速并逐步显示计数点', async () => {
    const { el, unmount } = await mountApp(PaperTape)
    const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speedTexts).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(el.querySelectorAll('svg circle')).toHaveLength(7)

    const playBtn = () => findButtonStartingWith(el, '▶ 打点')
    playBtn().click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    // 播放开始后先只显示第 1 个点
    expect(el.querySelectorAll('svg circle')).toHaveLength(1)
    // 切到 2× 加快打点
    findButton(el, '2×').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 8; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(el.querySelectorAll('svg circle').length).toBeGreaterThan(1)

    // 显示全部会停止播放
    findButton(el, '显示全部').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelectorAll('svg circle')).toHaveLength(7)

    // 再次播放后卸载清理 rAF
    findButtonStartingWith(el, '▶ 打点').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('FreeFall 切换真空/空气阻力会重置动画', async () => {
    const { el, unmount } = await mountApp(FreeFall)
    findButton(el, '▶ 释放').click()
    await nextTick()
    flushFrame(1000)
    flushFrame(1100)
    await nextTick()
    findButton(el, '有空气阻力（示意）').click()
    await nextTick()
    expect(frames.size).toBe(0)
    expect(el.querySelector('.controls .chip.on')?.textContent).toBe('有空气阻力（示意）')
    await unmount()
  })
})
