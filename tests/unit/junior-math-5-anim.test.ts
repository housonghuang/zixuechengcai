import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath5 } from '../../src/subjects/junior-math-5'
import { chapters } from '../../src/subjects/junior-math-5/content'
import { coachVisuals } from '../../src/subjects/junior-math-5/anim/coachVisuals'
import CoachFigure from '../../src/subjects/junior-math-5/anim/CoachFigure.vue'
import QuadraticLab from '../../src/subjects/junior-math-5/anim/QuadraticLab.vue'
import QuadFuncLab from '../../src/subjects/junior-math-5/anim/QuadFuncLab.vue'
import InverseLab from '../../src/subjects/junior-math-5/anim/InverseLab.vue'
import RotateLab from '../../src/subjects/junior-math-5/anim/RotateLab.vue'
import CircleLab from '../../src/subjects/junior-math-5/anim/CircleLab.vue'
import CircleLineLab from '../../src/subjects/junior-math-5/anim/CircleLineLab.vue'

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
const mergedLessons = juniorMath5.chapters.flatMap((c) => c.lessons)

describe('九年级上册专题交互动画注册', () => {
  it('每个小节至少挂 1 个专属实验台动画，且已全部注册', () => {
    const labKeys = Object.keys(juniorMath5.anims ?? {}).filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(29)
    expect(Object.keys(juniorMath5.anims ?? {})).toHaveLength(58)
    const titles = new Set<string>()
    for (const key of labKeys) {
      const def = juniorMath5.anims?.[key]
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
      for (const a of anims) expect(juniorMath5.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
  })

  it('各章重点小节交给对应交互实验台（一元二次方程、二次函数、反比例函数、旋转、圆、直线与圆）', () => {
    const byLesson = Object.fromEntries(
      juniorMath5.chapters.flatMap((c) => c.lessons).map((l) => [l.id, l.anims ?? []])
    )
    expect(byLesson['j5-quadratic-concept']).toEqual(expect.arrayContaining(['quadratic-concept', 'j5-quadratic-concept-coach']))
    expect(byLesson['j5-quadfunc-vertex']).toEqual(expect.arrayContaining(['quadfunc-vertex']))
    expect(byLesson['j5-inverse-graph']).toEqual(expect.arrayContaining(['inverse-graph']))
    expect(byLesson['j5-rotate-origin']).toEqual(expect.arrayContaining(['rotate-origin']))
    expect(byLesson['j5-circle-inscribed']).toEqual(expect.arrayContaining(['circle-inscribed']))
    expect(byLesson['j5-circle-tangent']).toEqual(expect.arrayContaining(['circle-tangent']))
  })

  it('例题精讲 116 页均配置了动态示意图，模式合法', () => {
    const lessonIds = allLessons.map((l) => l.id)
    expect(Object.keys(coachVisuals).sort()).toEqual([...lessonIds].sort())
    let total = 0
    for (const id of lessonIds) {
      const list = coachVisuals[id]
      expect(list, id).toHaveLength(4)
      for (const v of list) {
        total += 1
        expect(v.caption.length, id).toBeGreaterThan(2)
        expect(['quadratic', 'quadfunc', 'inverse', 'rotate', 'circle', 'circleline']).toContain(v.kind)
      }
    }
    expect(total).toBe(116)
  })
})

describe('六个互动实验台均可运行并清理 rAF', () => {
  const labs: Array<[string, Component]> = [
    ['QuadraticLab', QuadraticLab],
    ['QuadFuncLab', QuadFuncLab],
    ['InverseLab', InverseLab],
    ['RotateLab', RotateLab],
    ['CircleLab', CircleLab],
    ['CircleLineLab', CircleLineLab]
  ]
  for (const [name, component] of labs) {
    it(`${name} 渲染 SVG、滑块与四档倍速，播放/暂停/卸载清理 rAF`, async () => {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.jm5-lab')).toBeTruthy()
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

  it('QuadraticLab 改变系数时更新判别式，方程无理根保留根号', async () => {
    const { el, unmount } = await mountApp(QuadraticLab, { initialTab: 'formula', only: ['formula'], title: '公式法' })
    expect(el.querySelector('.formula')?.textContent).toContain('Δ = b² − 4ac = 1')
    expect(el.querySelector('.formula')?.textContent).toContain('x₁ = 2，x₂ = 3')
    await setRange(el, '一次项 b', -6)
    const formula = el.querySelector('.formula')?.textContent ?? ''
    expect(formula).toContain('√3')
    expect(formula).toContain('保留根号')
    await unmount()
  })

  it('QuadFuncLab 改变二次项系数时开口方向变化，抛物线超出视图被截断', async () => {
    const { el, unmount } = await mountApp(QuadFuncLab, { initialTab: 'concept', only: ['concept'], title: '二次函数' })
    expect(el.querySelector('.formula')?.textContent).toContain('顶点 (0, -4)')
    await setRange(el, '二次项 a', -1)
    expect(el.querySelector('.readout')?.textContent).toContain('开口：向下')
    const polylines = [...el.querySelectorAll('svg.lab-svg polyline')]
    expect(polylines.length).toBeGreaterThanOrEqual(1)
    const points = polylines
      .flatMap((line) => (line.getAttribute('points') ?? '').trim().split(/\s+/))
      .filter(Boolean)
      .map((pair) => pair.split(',').map(Number))
    expect(points.length).toBeGreaterThan(20)
    // 绘图区顶部为 y = 22，截断后曲线点不应被压到绘图区顶部边界
    expect(points.every(([, y]) => y > 10)).toBe(true)
    expect(el.querySelector('.zoom-bar')).toBeTruthy()
    await unmount()
  })

  it('InverseLab 改变比例系数时象限与增减性变化，两支分别绘制', async () => {
    const { el, unmount } = await mountApp(InverseLab, { initialTab: 'graph', only: ['graph'], title: '反比例函数' })
    expect(el.querySelector('.formula')?.textContent).toContain('第一、三象限')
    await setRange(el, '比例系数 k', -2)
    expect(el.querySelector('.formula')?.textContent).toContain('第二、四象限')
    expect(el.querySelector('.readout')?.textContent).toContain('每个象限内 y 随 x 增大而增大')
    expect(el.querySelectorAll('svg.lab-svg polyline').length).toBeGreaterThanOrEqual(2)
    await unmount()
  })

  it('RotateLab 改变旋转角与正多边形边数时更新结论', async () => {
    const { el, unmount } = await mountApp(RotateLab, { initialTab: 'concept', only: ['concept', 'symmetric'], title: '旋转' })
    expect(el.querySelector('.formula')?.textContent).toContain('旋转 90°')
    await setRange(el, '旋转角 θ', 180)
    expect(el.querySelector('.formula')?.textContent).toContain('旋转 180°')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('正 4 边形')
    expect(el.querySelector('.formula')?.textContent).toContain('是中心对称图形')
    await setRange(el, '正多边形边数 n', 5)
    expect(el.querySelector('.formula')?.textContent).toContain('正 5 边形')
    expect(el.querySelector('.formula')?.textContent).toContain('不是中心对称图形')
    await unmount()
  })

  it('CircleLab 切换圆周角标签并改变圆心角时同步更新圆周角', async () => {
    const { el, unmount } = await mountApp(CircleLab, { title: '圆' })
    expect(el.querySelector('.formula')?.textContent).toContain('⊙O 的半径 r = 6')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[4].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('圆心角 120°')
    expect(el.querySelector('.formula')?.textContent).toContain('圆周角 ∠APB = 60°')
    await setRange(el, '圆心角 θ', 180)
    expect(el.querySelector('.formula')?.textContent).toContain('圆周角 ∠APB = 90°')
    await unmount()
  })

  it('CircleLineLab 改变圆心到直线距离时判断相交、相切与相离', async () => {
    const { el, unmount } = await mountApp(CircleLineLab, { initialTab: 'line', only: ['line'], title: '直线与圆' })
    expect(el.querySelector('.formula')?.textContent).toContain('相交（两个公共点，d < r）')
    await setRange(el, '圆心到直线距离 d', 6)
    expect(el.querySelector('.formula')?.textContent).toContain('相切（一个公共点，d = r）')
    await setRange(el, '圆心到直线距离 d', 8)
    expect(el.querySelector('.formula')?.textContent).toContain('相离（没有公共点，d > r）')
    await unmount()
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  it('随步骤与播放进度渲染动态 SVG，并支持滑块调节', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      lessonId: 'j5-quadratic-concept',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()
    expect(el.querySelector('.cf-readout')?.textContent).toContain('一元二次方程的概念')
    const svgBefore = el.querySelector('.coach-figure svg')?.innerHTML ?? ''
    const labelBefore = el.querySelector('.cf-sliders label span')?.textContent ?? ''
    await setRange(el, '系数 / 参数', 4)
    expect(el.querySelector('.cf-sliders label span')?.textContent).not.toBe(labelBefore)
    expect(el.querySelector('.cf-sliders label span')?.textContent).toContain('4')
    expect(el.querySelector('.coach-figure svg')?.innerHTML).not.toBe(svgBefore)
    await unmount()
  })

  it('六类学科图形都能渲染（一元二次方程、二次函数、反比例函数、旋转、圆、直线与圆）', async () => {
    const cases: Array<[string, number]> = [
      ['j5-quadratic-concept', 0],
      ['j5-quadfunc-concept', 0],
      ['j5-inverse-concept', 0],
      ['j5-rotate-concept', 0],
      ['j5-circle-concept', 0],
      ['j5-circle-line', 0]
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

  it('初三九上专属 CSS 覆盖实验台与 CoachFigure 的深浅主题变量与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math-5/anim/junior-math5.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm5-lab',
      '.jm5-lab svg.lab-svg',
      '.player.junior-coach .coach-figure',
      '.app-root.theme-light .player.jm5-lab',
      '.app-root.theme-light .player.junior-coach .coach-figure'
    ]) {
      expect(css, selector).toContain(selector)
    }
    expect(css).toContain('--j5-bg: #ffffff')
  })
})
