import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { juniorMath2 } from '../../src/subjects/junior-math-2'
import { chapters } from '../../src/subjects/junior-math-2/content'
import { coachVisuals } from '../../src/subjects/junior-math-2/anim/coachVisuals'
import CoachFigure from '../../src/subjects/junior-math-2/anim/CoachFigure.vue'
import LinesLab from '../../src/subjects/junior-math-2/anim/LinesLab.vue'
import RealLab from '../../src/subjects/junior-math-2/anim/RealLab.vue'
import CoordinateLab from '../../src/subjects/junior-math-2/anim/CoordinateLab.vue'
import SystemLab from '../../src/subjects/junior-math-2/anim/SystemLab.vue'
import InequalityLab from '../../src/subjects/junior-math-2/anim/InequalityLab.vue'
import DataLab from '../../src/subjects/junior-math-2/anim/DataLab.vue'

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
const mergedLessons = juniorMath2.chapters.flatMap((c) => c.lessons)

describe('七年级下册专题交互动画注册', () => {
  it('每个小节至少挂 1 个专属实验台动画，且已全部注册', () => {
    const labKeys = Object.keys(juniorMath2.anims ?? {}).filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(32)
    expect(Object.keys(juniorMath2.anims ?? {})).toHaveLength(64)
    const titles = new Set<string>()
    for (const key of labKeys) {
      const def = juniorMath2.anims?.[key]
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
      for (const a of anims) expect(juniorMath2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
    }
  })

  it('重点章节交给专门的交互实验台（平面直角坐标系、实数、方程组、不等式、统计、相交线平行线）', () => {
    const byLesson = Object.fromEntries(
      juniorMath2.chapters.flatMap((c) => c.lessons).map((l) => [l.id, l.anims ?? []])
    )
    expect(byLesson['j2-coord-concept']).toEqual(expect.arrayContaining(['coord-concept', 'j2-coord-concept-coach']))
    expect(byLesson['j2-coord-translate']).toEqual(expect.arrayContaining(['coord-translate']))
    expect(byLesson['j2-topic-coord']).toEqual(expect.arrayContaining(['coord-topic', 'coord-figure']))
    expect(byLesson['j2-lines-intersect']).toEqual(expect.arrayContaining(['lines-intersect']))
    expect(byLesson['j2-topic-parallel']).toEqual(expect.arrayContaining(['lines-inflection', 'lines-parallel-property']))
    expect(byLesson['j2-real-number']).toEqual(expect.arrayContaining(['real-number', 'real-estimate']))
    expect(byLesson['j2-system-application']).toEqual(expect.arrayContaining(['system-application']))
    expect(byLesson['j2-inequality-system']).toEqual(expect.arrayContaining(['inequality-system']))
    expect(byLesson['j2-histogram']).toEqual(expect.arrayContaining(['data-histogram']))
  })

  it('例题精讲 128 页均配置了动态示意图，模式合法', () => {
    const lessonIds = allLessons.map((l) => l.id)
    expect(Object.keys(coachVisuals).sort()).toEqual([...lessonIds].sort())
    let total = 0
    for (const id of lessonIds) {
      const list = coachVisuals[id]
      expect(list, id).toHaveLength(4)
      for (const v of list) {
        total += 1
        expect(v.caption.length, id).toBeGreaterThan(2)
        expect(['lines', 'numberline', 'coord', 'algebra', 'inequality', 'chart']).toContain(v.kind)
      }
    }
    expect(total).toBe(128)
  })
})

describe('六个互动实验台均可运行并清理 rAF', () => {
  const labs: Array<[string, Component]> = [
    ['LinesLab', LinesLab],
    ['RealLab', RealLab],
    ['CoordinateLab', CoordinateLab],
    ['SystemLab', SystemLab],
    ['InequalityLab', InequalityLab],
    ['DataLab', DataLab]
  ]
  for (const [name, component] of labs) {
    it(`${name} 渲染 SVG、滑块与四档倍速，播放/暂停/卸载清理 rAF`, async () => {
      const { el, unmount } = await mountApp(component)
      expect(el.querySelector('.jm2-lab')).toBeTruthy()
      expect(el.querySelector('svg.lab-svg')).toBeTruthy()
      expect(el.querySelectorAll('.tabs button').length).toBeGreaterThanOrEqual(1)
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

  it('六个实验台的全部标签页都能切换并保持 SVG 渲染（含方程组应用题/三元/含参与坐标规律）', async () => {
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

  it('LinesLab 可调角度并实时更新对顶角、邻补角读数', async () => {
    const { el, unmount } = await mountApp(LinesLab, { initialTab: 'intersect', only: ['intersect'], title: '对顶角' })
    expect(el.textContent).toContain('50°')
    await setRange(el, '直线 CD 倾斜角', 80)
    expect(el.textContent).toContain('80°')
    expect(el.textContent).toContain('100°')
    await unmount()
  })

  it('CoordinateLab 支持象限、图形、位置、平移、面积与规律切换', async () => {
    const { el, unmount } = await mountApp(CoordinateLab)
    expect(el.textContent).toContain('平面直角坐标系实验室')
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    expect(tabs.map((b) => b.textContent?.trim())).toEqual([
      '坐标系与象限',
      '坐标与图形',
      '用坐标表示位置',
      '坐标平移',
      '面积与规律'
    ])
    tabs[3].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('平移向量')
    await setRange(el, '向右平移 dx', 4)
    expect(el.querySelector('.formula')?.textContent).toContain('(4, 2)')
    tabs[4].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('面积法')
    await unmount()
  })

  it('InequalityLab 性质天平乘负数时不等号变向，方案/计费/含参模式可切换', async () => {
    const { el, unmount } = await mountApp(InequalityLab, { initialTab: 'property', only: ['property'], title: '性质' })
    findButton(el, '×(-1)').click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('不等号方向改变')
    expect(el.textContent).toContain('方向改变')
    await unmount()

    const topic = await mountApp(InequalityLab, { initialTab: 'topic', only: ['topic'], title: '方案' })
    expect(topic.el.textContent).toContain('方式一')
    findButton(topic.el, '阶梯计费').click()
    await nextTick()
    expect(topic.el.textContent).toContain('最多用水 30 吨')
    findButton(topic.el, '含参不等式').click()
    await nextTick()
    expect(topic.el.textContent).toContain('含参不等式')
    await topic.unmount()
  })

  it('DataLab 直方图组距改变时实时更新组数，统计图切换条形/扇形/折线', async () => {
    const { el, unmount } = await mountApp(DataLab, {
      initialTab: 'histogram',
      only: ['histogram'],
      title: '直方图'
    })
    expect(el.querySelector('.formula')?.textContent).toContain('组距 = 10')
    await setRange(el, '组距', 5)
    expect(el.querySelector('.formula')?.textContent).toContain('组距 = 5')
    expect(el.querySelector('.formula')?.textContent).toContain('= 10')
    await unmount()

    const chart = await mountApp(DataLab, { initialTab: 'chart', only: ['chart'], title: '统计图' })
    findButton(chart.el, '看占比 → 扇形图').click()
    await nextTick()
    expect(chart.el.querySelector('.formula')?.textContent).toContain('扇形统计图')
    findButton(chart.el, '看趋势 → 折线图').click()
    await nextTick()
    expect(chart.el.querySelector('.formula')?.textContent).toContain('折线统计图')
    await chart.unmount()
  })
})

describe('例题精讲内嵌动态示意图 CoachFigure', () => {
  it('随步骤与播放进度渲染动态 SVG，并支持滑块调节', async () => {
    const { el, unmount } = await mountApp(CoachFigure, {
      lessonId: 'j2-lines-intersect',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(el.querySelector('.coach-figure')).toBeTruthy()
    expect(el.querySelector('.coach-figure svg')).toBeTruthy()
    expect(el.querySelector('.cf-head')?.textContent).toContain('对顶角相等')
    expect(el.textContent).toContain('50°')
    const before = el.querySelector('.cf-readout')?.textContent ?? ''
    await setRange(el, '倾斜角', 90)
    expect(el.querySelector('.cf-readout')?.textContent).not.toBe(before)
    expect(el.textContent).toContain('90°')
    await unmount()
  })

  it('六类学科图形都能渲染（几何、实数、坐标、方程、不等式、统计）', async () => {
    const cases: Array<[string, number]> = [
      ['j2-lines-intersect', 0],
      ['j2-square-root', 0],
      ['j2-coord-concept', 0],
      ['j2-system-substitution', 0],
      ['j2-linear-inequality', 0],
      ['j2-histogram', 0]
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

  it('初一七下专属 CSS 覆盖实验台与 CoachFigure 的深浅主题变量与自定义类', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/junior-math-2/anim/junior-math2.css'),
      'utf8'
    )
    for (const selector of [
      '.player.jm2-lab',
      '.jm2-lab svg.lab-svg',
      '.player.junior-coach .coach-figure',
      '.app-root.theme-light .player.jm2-lab',
      '.app-root.theme-light .player.junior-coach .coach-figure'
    ]) {
      expect(css, selector).toContain(selector)
    }
    const html = elLightCheck()
    expect(html).toContain('--j2-bg: #ffffff')
  })
})

function elLightCheck() {
  return fs.readFileSync(
    path.join(process.cwd(), 'src/subjects/junior-math-2/anim/junior-math2.css'),
    'utf8'
  )
}
