import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath4 } from '../../src/subjects/junior-math-4'
import { chapters } from '../../src/subjects/junior-math-4/content'
import { coachVisuals } from '../../src/subjects/junior-math-4/anim/coachVisuals'
import CoachFigure from '../../src/subjects/junior-math-4/anim/CoachFigure.vue'
import RadicalLab from '../../src/subjects/junior-math-4/anim/RadicalLab.vue'
import PythagorasLab from '../../src/subjects/junior-math-4/anim/PythagorasLab.vue'
import QuadLab from '../../src/subjects/junior-math-4/anim/QuadLab.vue'
import FunctionLab from '../../src/subjects/junior-math-4/anim/FunctionLab.vue'
import LinearLab from '../../src/subjects/junior-math-4/anim/LinearLab.vue'
import StatsLab from '../../src/subjects/junior-math-4/anim/StatsLab.vue'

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

async function setRange(el: Element, labelText: string, value: number) {
  const labels = [...el.querySelectorAll('.sliders label, .cf-sliders label')] as HTMLElement[]
  const target = labels.find((l) => l.textContent?.includes(labelText))
  if (!target) throw new Error(`未找到滑块：${labelText}`)
  const input = target.querySelector('input[type="range"]') as HTMLInputElement
  input.value = String(value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
}

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

const allLessons = chapters.flatMap((c) => c.lessons)
const mergedLessons = juniorMath4.chapters.flatMap((c) => c.lessons)

describe('八年级下册专题交互动画注册', () => {
  it('每个小节至少挂 1 个专属实验台动画，且已全部注册', () => {
    const labKeys = Object.keys(juniorMath4.anims ?? {}).filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(33)
    expect(Object.keys(juniorMath4.anims ?? {})).toHaveLength(66)
    const titles = new Set<string>()
    for (const key of labKeys) {
      const def = juniorMath4.anims?.[key]
      expect(def, key).toBeTruthy()
      const title = def?.props?.title
      expect(typeof title, key).toBe('string')
      expect(titles.has(title as string), `重复动画标题 ${title}`).toBe(false)
      titles.add(title as string)
    }
    for (const lesson of mergedLessons) {
      const anims = lesson.anims ?? []
      expect(anims.length, lesson.id).toBeGreaterThanOrEqual(2)
      const labAnims = anims.filter((a) => !a.endsWith('-coach'))
      expect(labAnims.length, `${lesson.id} 应有专属交互动画`).toBeGreaterThanOrEqual(1)
      for (const a of anims) expect(juniorMath4.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
  })

  it('各章重点小节交给对应交互实验台（二次根式、勾股定理、四边形、函数、一次函数、数据的分析）', () => {
    const byLesson = Object.fromEntries(
      juniorMath4.chapters.flatMap((c) => c.lessons).map((l) => [l.id, l.anims ?? []])
    )
    expect(byLesson['j4-radical-concept']).toEqual(expect.arrayContaining(['radical-concept', 'j4-radical-concept-coach']))
    expect(byLesson['j4-pythagoras-theorem']).toEqual(expect.arrayContaining(['pyth-theorem']))
    expect(byLesson['j4-quad-polygon']).toEqual(expect.arrayContaining(['quad-polygon']))
    expect(byLesson['j4-function-graph']).toEqual(expect.arrayContaining(['func-graph']))
    expect(byLesson['j4-linear-graph']).toEqual(expect.arrayContaining(['linear-graph']))
    expect(byLesson['j4-stats-variance']).toEqual(expect.arrayContaining(['stats-variance']))
  })

  it('例题精讲 132 页均配置了动态示意图，模式合法', () => {
    const lessonIds = allLessons.map((l) => l.id)
    expect(Object.keys(coachVisuals).sort()).toEqual([...lessonIds].sort())
    let total = 0
    for (const id of lessonIds) {
      const list = coachVisuals[id]
      expect(list, id).toHaveLength(4)
      for (const v of list) {
        total += 1
        expect(v.caption.length, id).toBeGreaterThan(2)
        expect(['radical', 'pyth', 'quad', 'func', 'linear', 'stats']).toContain(v.kind)
      }
    }
    expect(total).toBe(132)
  })
})

describe('六个互动实验台均可运行并清理 rAF', () => {
  const labs: Array<[string, Component]> = [
    ['RadicalLab', RadicalLab],
    ['PythagorasLab', PythagorasLab],
    ['QuadLab', QuadLab],
    ['FunctionLab', FunctionLab],
    ['LinearLab', LinearLab],
    ['StatsLab', StatsLab]
  ]
  for (const [name, component] of labs) {
    it(`${name} 渲染 SVG、滑块与四档倍速，播放/暂停/卸载清理 rAF`, async () => {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.jm4-lab')).toBeTruthy()
      expect(el.querySelector('svg.lab-svg')).toBeTruthy()
      expect(el.querySelectorAll('.tabs button').length).toBeGreaterThanOrEqual(1)
      expect(el.querySelectorAll('.sliders input[type="range"]').length).toBeGreaterThanOrEqual(1)
      expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
        '0.2×',
        '0.5×',
        '1×',
        '2×'
      ])
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      let now = 1000
      for (let i = 0; i < 20; i++) {
        flushFrame(now)
        now += 60
      }
      await nextTick()
      findButton(el, '暂停').click()
      await nextTick()
      expect(frames.size).toBe(0)
      findButton(el, '播放').click()
      await nextTick()
      expect(frames.size).toBeGreaterThan(0)
      await unmount()
      expect(frames.size).toBe(0)
    })
  }

  it('六个实验台的全部标签页都能切换并保持 SVG 渲染', async () => {
    for (const [name, component] of labs) {
      const { el, unmount } = await mountApp(component)
      const tabButtons = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
      for (const btn of tabButtons) {
        btn.click()
        await nextTick()
        expect(el.querySelector('svg.lab-svg'), `${name} 标签 ${btn.textContent?.trim()}`).toBeTruthy()
      }
      await unmount()
    }
  })

  it('RadicalLab 改变被开方数时实时更新根式近似值', async () => {
    const { el, unmount } = await mountApp(RadicalLab, { initialTab: 'concept', only: ['concept'], title: '二次根式' })
    expect(el.querySelector('.formula')?.textContent).toContain('√6')
    await setRange(el, '被开方数 n', 4)
    expect(el.querySelector('.formula')?.textContent).toContain('√4 ≈ 2')
    await unmount()
  })

  it('PythagorasLab 改变直角边时同步更新斜边与平方和', async () => {
    const { el, unmount } = await mountApp(PythagorasLab, { initialTab: 'theorem', only: ['theorem'], title: '勾股定理' })
    expect(el.querySelector('.formula')?.textContent).toContain('25')
    await setRange(el, '直角边 a', 6)
    const formula = el.querySelector('.formula')?.textContent ?? ''
    expect(formula).toContain('a=6')
    expect(formula).toContain('52')
    await unmount()
  })

  it('QuadLab 支持多边形边数变化与特殊平行四边形切换', async () => {
    const { el, unmount } = await mountApp(QuadLab, { initialTab: 'polygon', only: ['polygon', 'rectangle'], title: '多边形' })
    expect(el.querySelector('.formula')?.textContent).toContain('540°')
    await setRange(el, '边数 n', 6)
    expect(el.querySelector('.formula')?.textContent).toContain('720°')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('四个角都是直角')
    await unmount()
  })

  it('FunctionLab 改变自变量时更新唯一对应的函数值', async () => {
    const { el, unmount } = await mountApp(FunctionLab, { initialTab: 'graph', only: ['graph'], title: '函数图象' })
    await setRange(el, '自变量 x', 2)
    expect(el.querySelector('.readout')?.textContent).toContain('(2, 0)')
    await unmount()
  })

  it('FunctionLab 抛物线超出坐标系的部分被截断，不在顶部形成多余水平线', async () => {
    const { el, unmount } = await mountApp(FunctionLab, { initialTab: 'graph', only: ['graph'], title: '函数图象' })
    const polylines = [...el.querySelectorAll('svg.lab-svg polyline')]
    expect(polylines.length).toBeGreaterThanOrEqual(1)
    const points = polylines
      .flatMap((line) => (line.getAttribute('points') ?? '').trim().split(/\s+/))
      .filter(Boolean)
      .map((pair) => pair.split(',').map(Number))
    expect(points.some(([x]) => x < 320)).toBe(true)
    expect(points.some(([x]) => x > 320)).toBe(true)
    // 坐标系顶部对应 y = 7，映射为屏幕坐标 13；截断后任何曲线点都不应被压到顶边
    expect(points.every(([, y]) => y > 13)).toBe(true)
    await unmount()
  })

  it('LinearLab 改变斜率 k 时直线增减性随之变化', async () => {
    const { el, unmount } = await mountApp(LinearLab, { initialTab: 'graph', only: ['graph'], title: '一次函数图象' })
    expect(el.querySelector('.formula')?.textContent).toContain('k = 2')
    await setRange(el, '斜率 k', -2)
    const formula = el.querySelector('.formula')?.textContent ?? ''
    expect(formula).toContain('k = -2')
    expect(formula).toContain('减小')
    await unmount()
  })

  it('StatsLab 改变最大值时更新平均数与方差', async () => {
    const { el, unmount } = await mountApp(StatsLab, { initialTab: 'variance', only: ['variance'], title: '方差' })
    expect(el.querySelector('.formula')?.textContent).toContain('2.24')
    await setRange(el, '最大值', 8)
    expect(el.querySelector('.formula')?.textContent).toContain('4.16')
    await unmount()
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  it('随步骤与播放进度渲染动态 SVG，并支持滑块调节', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      lessonId: 'j4-radical-concept',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()
    expect(el.querySelector('.cf-readout')?.textContent).toContain('二次根式的概念')
    const svgBefore = el.querySelector('.coach-figure svg')?.innerHTML ?? ''
    const labelBefore = el.querySelector('.cf-sliders label span')?.textContent ?? ''
    await setRange(el, '被开方数 n', 5)
    expect(el.querySelector('.cf-sliders label span')?.textContent).not.toBe(labelBefore)
    expect(el.querySelector('.cf-sliders label span')?.textContent).toContain('5')
    expect(el.querySelector('.coach-figure svg')?.innerHTML).not.toBe(svgBefore)
    await unmount()
  })

  it('六类学科图形都能渲染（二次根式、勾股定理、四边形、函数、一次函数、数据的分析）', async () => {
    const cases: Array<[string, number]> = [
      ['j4-radical-concept', 0],
      ['j4-pythagoras-theorem', 0],
      ['j4-quad-polygon', 0],
      ['j4-function-concept', 0],
      ['j4-linear-concept', 0],
      ['j4-stats-average', 0]
    ]
    for (const [lessonId, tabIndex] of cases) {
      const { el, unmount } = await mountApp(CoachFigure, {
        lessonId,
        tabIndex,
        step: 1,
        progress: 0.4,
        playing: true
      })
      expect(el.querySelector('svg'), lessonId).toBeTruthy()
      expect(el.querySelector('.cf-readout')?.textContent, lessonId).toContain('步骤 2 / 4')
      await unmount()
    }
  })

  it('coachVisuals 中每一种 kind + mode 组合都能渲染出动态 SVG', async () => {
    const seen = new Set<string>()
    for (const [lessonId, list] of Object.entries(coachVisuals)) {
      for (let i = 0; i < list.length; i++) {
        const v = list[i]
        const key = `${v.kind}:${v.mode}`
        if (seen.has(key)) continue
        seen.add(key)
        const { el, unmount } = await mountApp(CoachFigure, {
          lessonId,
          tabIndex: i,
          step: 1,
          progress: 0.3,
          playing: false
        })
        expect(el.querySelector('svg'), key).toBeTruthy()
        await unmount()
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(20)
  })

  it('初二八下专属 CSS 覆盖实验台与 CoachFigure 的深浅主题变量与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math-4/anim/junior-math4.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm4-lab',
      '.jm4-lab svg.lab-svg',
      '.player.junior-coach .coach-figure',
      '.app-root.theme-light .player.jm4-lab',
      '.app-root.theme-light .player.junior-coach .coach-figure'
    ]) {
      expect(css, selector).toContain(selector)
    }
    expect(css).toContain('--j4-bg: #ffffff')
  })
})
