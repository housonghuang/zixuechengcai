import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import { primaryMath2 } from '../../src/subjects/primary-math-2'
import { coachTabs } from '../../src/subjects/primary-math-2/anim/coachData'
import { coachVisuals, resolveCoachVisual } from '../../src/subjects/primary-math-2/anim/coachVisuals'
import CoachFigure from '../../src/subjects/primary-math-2/anim/CoachFigure.vue'
import ReviewLab from '../../src/subjects/primary-math-2/anim/ReviewLab.vue'
import ProportionLab from '../../src/subjects/primary-math-2/anim/ProportionLab.vue'
import PrimaryCoach from '../../src/subjects/primary-math-2/anim/PrimaryCoach.vue'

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

describe('小学六下动画对齐（每个小节至少 1 个专属交互动画）', () => {
  it('每个小节都有非精讲动画，新增复习与比例动画均已注册', () => {
    const allKeys = Object.keys(primaryMath2.anims ?? {})
    const labKeys = allKeys.filter((k) => !k.endsWith('-coach'))
    expect(labKeys).toHaveLength(23)
    expect(allKeys).toHaveLength(54)
    for (const c of primaryMath2.chapters) {
      for (const l of c.lessons) {
        const anims = l.anims ?? []
        expect(new Set(anims).size, l.id).toBe(anims.length)
        expect(anims.some((a) => !a.endsWith('-coach')), `${l.id} 缺专属交互动画`).toBe(true)
        for (const a of anims) expect(primaryMath2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    const review = primaryMath2.chapters.find((c) => c.id === 'pm2-ch6')!
    expect(review.lessons.find((l) => l.id === 'pm2-review-stats')?.anims).toContain('review-stats')
    expect(review.lessons.find((l) => l.id === 'pm2-review-thinking')?.anims).toContain('review-thinking')
    expect(review.lessons.find((l) => l.id === 'pm2-review-practice')?.anims).toContain('review-practice')
    const ratio = primaryMath2.chapters.find((c) => c.id === 'pm2-ch4')!
    expect(ratio.lessons.find((l) => l.id === 'pm2-ratio-property')?.anims).toContain('proportion-property')
    expect(ratio.lessons.find((l) => l.id === 'pm2-ratio-solve')?.anims).toContain('proportion-solve')
  })
})

describe('ReviewLab 整理与复习实验室', () => {
  it('统计与概率：统计图切换、极端值对平均数的影响、播放/倍速与 rAF 清理', async () => {
    const { el, unmount } = await mountApp(ReviewLab)
    expect(el.querySelector('svg.lab-svg')).toBeTruthy()
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
      '0.2×',
      '0.5×',
      '1×',
      '2×'
    ])
    expect(el.textContent).toContain('平均数 = 88')
    findButton(el, '加入极端值 10').click()
    await nextTick()
    expect(el.textContent).toContain('平均数 = 75')
    findButton(el, '折线图').click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('折线统计图')
    findButton(el, '扇形图').click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('扇形统计图')
    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    for (let i = 0; i < 15; i++) {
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

  it('数学思考：找规律、周期、观察物体切换，滑块实时更新', async () => {
    const { el, unmount } = await mountApp(ReviewLab, { initialTab: 'thinking', only: ['thinking'], title: '数学思考' })
    expect(el.textContent).toContain('n²')
    await setRange(el, '奇数个数 n', 6)
    expect(el.textContent).toContain('n = 6')
    expect(el.textContent).toContain('n² = 36')
    findButton(el, '周期问题').click()
    await nextTick()
    expect(el.textContent).toContain('座舱离地面高度')
    await setRange(el, '时间（分钟）', 6)
    expect(el.textContent).toContain('22')
    findButton(el, '观察物体').click()
    await nextTick()
    expect(el.textContent).toContain('共有 4 种叠放位置')
    findButton(el, '叠放在第 3 个上面').click()
    await nextTick()
    expect(el.textContent).toContain('叠放在第 3 个上面')
    await unmount()
  })

  it('综合与实践：绿色出行、五日游预算、邮票、杠杆四种场景都可交互', async () => {
    const { el, unmount } = await mountApp(ReviewLab, { initialTab: 'practice', only: ['practice'], title: '综合与实践' })
    expect(el.textContent).toContain('私家车')
    await setRange(el, '调查总人数', 220)
    expect(el.textContent).toContain('私家车 80 人')
    findButton(el, '五日游预算').click()
    await nextTick()
    expect(el.textContent).toContain('总费用 5850 元')
    await setRange(el, '预算', 5800)
    expect(el.textContent).toContain('还差 50 元')
    findButton(el, '邮票中的数学').click()
    await nextTick()
    expect(el.textContent).toContain('合计 4.0 元')
    await setRange(el, '1.2 元邮票张数', 0)
    await setRange(el, '0.8 元邮票张数', 5)
    expect(el.textContent).toContain('合计 4.0 元')
    findButton(el, '有趣的平衡').click()
    await nextTick()
    expect(el.textContent).toContain('杠杆平衡')
    await setRange(el, '钩码数', 4)
    expect(el.textContent).toContain('不平衡')
    await unmount()
  })
})

describe('ProportionLab 比例新标签', () => {
  it('比例的基本性质与解比例都能切换并实时计算', async () => {
    const { el, unmount } = await mountApp(ProportionLab)
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    expect(tabs.map((b) => b.textContent?.trim())).toEqual([
      '比例的意义',
      '比例的基本性质',
      '解比例',
      '正比例',
      '反比例'
    ])
    tabs[1].click()
    await nextTick()
    expect(el.textContent).toContain('外项积 3 × 12 = 36')
    expect(el.textContent).toContain('内项积 4 × 9 = 36')
    tabs[2].click()
    await nextTick()
    expect(el.querySelector('.formula')?.textContent).toContain('3 : 4 = 9 : x')
    const solveSvg = el.querySelector('svg.lab-svg')!
    expect(solveSvg.querySelector('rect.lab-panel')).toBeTruthy()
    expect(solveSvg.querySelector('rect[fill="#0f172a"]')).toBeFalsy()
    await setRange(el, 'a =', 6)
    expect(el.querySelector('.formula')?.textContent).toContain('6x = 36')
    await unmount()
  })
})

describe('六下例题精讲内嵌动态示意图 CoachFigure', () => {
  it('31 个小节均有配置，且全部标签页的模式组合都能渲染动态 SVG', async () => {
    expect(Object.keys(coachVisuals)).toHaveLength(31)
    const seen = new Set<string>()
    for (const [lessonId, cfg] of Object.entries(coachVisuals)) {
      const tabs = coachTabs[lessonId]
      expect(tabs?.length, lessonId).toBeGreaterThanOrEqual(4)
      for (let i = 0; i < tabs.length; i++) {
        const v = resolveCoachVisual(lessonId, i)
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
        expect(el.querySelector('.cf-head')?.textContent).toContain('例')
        await unmount()
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(18)
  })

  it('百分比、比例、立体图形滑块可调，动态数值实时更新', async () => {
    const pct = await mountApp(CoachFigure, {
      lessonId: 'pm2-discount',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(pct.el.textContent).toContain('80%')
    await setRange(pct.el, '百分比', 60)
    expect(pct.el.textContent).toContain('60%')
    await pct.unmount()

    const solve = await mountApp(CoachFigure, {
      lessonId: 'pm2-ratio-solve',
      tabIndex: 0,
      step: 0,
      progress: 0,
      playing: false
    })
    expect(solve.el.textContent).toContain('✓')
    await setRange(solve.el, '未知数 x', 5)
    expect(solve.el.textContent).toContain('继续调整到 6')
    await solve.unmount()
  })

  it('PrimaryCoach 每个小节的例题精讲都挂载动态示意图', async () => {
    const seen = Object.keys(coachVisuals)
    for (const lessonId of seen) {
      const { el, unmount } = await mountApp(PrimaryCoach, { lessonId })
      expect(el.querySelector('.coach-figure svg'), lessonId).toBeTruthy()
      await unmount()
    }
  })

  it('六下专属 CSS 覆盖 ReviewLab 与 CoachFigure 的深浅主题', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'src/subjects/primary-math-2/anim/primary-math2.css'),
      'utf8'
    )
    for (const selector of [
      '.player.pm2-lab',
      '.pm2-lab svg.lab-svg',
      '.pm2-lab .lab-svg .lab-panel',
      '.pm2-lab .lab-svg .pm2-text-blue',
      '.app-root.theme-light .player.pm2-lab .lab-svg .lab-panel',
      '.app-root.theme-light .player.pm2-lab .lab-svg .pm2-text-amber',
      '.player.primary-coach .coach-figure',
      '.player.primary-coach .coach-figure .cf-panel',
      '.app-root.theme-light .player.pm2-lab',
      '.app-root.theme-light .player.primary-coach .coach-figure',
      '.app-root.theme-light .player.primary-coach .coach-figure .cf-panel'
    ]) {
      expect(css, selector).toContain(selector)
    }
  })
})
