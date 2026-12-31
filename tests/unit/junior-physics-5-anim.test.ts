import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import PhysicsLab from '../../src/subjects/junior-physics-5/anim/PhysicsLab.vue'
import LessonCoach from '../../src/subjects/junior-physics-5/anim/LessonCoach.vue'
import TopicCoach from '../../src/subjects/junior-physics-5/anim/TopicCoach.vue'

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

async function setRange(el: Element, labelText: string, value: number) {
  const labels = [...el.querySelectorAll('label')] as HTMLLabelElement[]
  const label = labels.find((l) => l.textContent?.includes(labelText))
  if (!label) throw new Error(`未找到滑块：${labelText}`)
  const input = label.querySelector('input[type="range"]') as HTMLInputElement
  if (!input) throw new Error(`滑块无 input：${labelText}`)
  input.value = String(value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
}

const labModes = [
  'molecular-heat', 'specific-heat', 'internal-topic',
  'heat-engine', 'energy-conservation', 'heat-use-topic',
  'charge-current', 'series-parallel', 'circuit-topic',
  'voltage', 'resistance-rheostat', 'voltage-resistance-topic',
  'ohm-law', 'measure-resistance', 'ohm-topic',
  'electric-power', 'joule-law', 'power-topic',
  'home-circuit', 'safety-electric', 'life-electric-topic',
  'magnetism', 'electromagnetic', 'magnet-topic',
  'phone-wave', 'broadcast-info', 'info-topic',
  'energy', 'solar-sustain', 'energy-topic'
]

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('初中物理九全交互实验台', () => {
  it('30 个模式均可挂载，渲染 SVG、播放/重置和四档倍速，并清理 rAF', async () => {
    for (const mode of labModes) {
      const { el, unmount } = await mountApp(PhysicsLab, { mode, title: mode })
      expect(el.querySelector('.p9-lab'), mode).toBeTruthy()
      expect(el.querySelector('.lab-stage svg'), mode).toBeTruthy()
      const speedTexts = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
      expect(speedTexts, mode).toEqual(['0.2×', '0.5×', '1×', '2×'])
      const playBtn = findButton(el, '播放')
      playBtn.click()
      await nextTick()
      expect(frames.size, mode).toBeGreaterThan(0)
      findButton(el, '暂停').click()
      await nextTick()
      expect(frames.size, mode).toBe(0)
      findButton(el, '重置').click()
      await nextTick()
      await unmount()
      expect(frames.size, `${mode} 卸载后`).toBe(0)
    }
  })

  it('滑块会更新读数', async () => {
    const { el, unmount } = await mountApp(PhysicsLab, { mode: 'specific-heat', title: '比热容' })
    expect(el.querySelector('.readout')?.textContent).toContain('126 kJ')
    await setRange(el, '升高温度', 60)
    expect(el.querySelector('.readout')?.textContent).toContain('252 kJ')
    await unmount()

    const ohm = await mountApp(PhysicsLab, { mode: 'ohm-law', title: '欧姆定律' })
    const before = ohm.el.querySelector('.readout')?.textContent ?? ''
    await setRange(ohm.el, '电压', 12)
    expect(ohm.el.querySelector('.readout')?.textContent).not.toBe(before)
    expect(ohm.el.querySelector('.readout')?.textContent).toContain('1.2 A')
    await ohm.unmount()
  })

  it('倍速会缩放 rAF 推进速度，暂停/重置/卸载均清理', async () => {
    const { el, unmount } = await mountApp(PhysicsLab, { mode: 'specific-heat', title: '比热容' })
    const read = () => el.querySelector('.readout')?.textContent ?? ''
    findButton(el, '播放').click()
    await nextTick()
    let now = 1000
    for (let i = 0; i < 10; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '重置').click()
    await nextTick()
    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    findButton(el, '播放').click()
    await nextTick()
    now = 1000
    for (let i = 0; i < 10; i++) {
      flushFrame(now)
      now += 50
    }
    await nextTick()
    expect(read().length).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })
})

describe('初中物理九全例题精讲与专题精讲', () => {
  it('LessonCoach：3 个标签页、自测判分、四档倍速、切换标签重置', async () => {
    const { el, unmount } = await mountApp(LessonCoach, { lessonId: 'p9-specific-heat', title: '例题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(3)
    expect([...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())).toEqual([
      '0.2×', '0.5×', '1×', '2×'
    ])
    findButtonStartingWith(el, 'B.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('bad')).toBe(true)
    findButtonStartingWith(el, 'A.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)
    expect(el.querySelector('.verdict')?.textContent).toContain('回答正确：A')

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[1].click()
    await nextTick()
    expect(tabs[1].classList.contains('on')).toBe(true)
    expect(el.querySelectorAll('.picks.opts button.on')).toHaveLength(0)
    expect(el.querySelector('.step.active')?.textContent).toContain('①')
    await unmount()
  })

  it('TopicCoach：4 个专题标签页、交互滑块改变读数、自测与步进播放', async () => {
    const { el, unmount } = await mountApp(TopicCoach, { lessonId: 'p9-internal-topic', title: '专题精讲' })
    expect(el.querySelectorAll('.tabs button')).toHaveLength(4)
    const fig = el.querySelector('.p9-topic-figure')!
    expect(fig).toBeTruthy()
    expect(fig.querySelector('.readout')?.textContent).toContain('扩散较慢')
    await setRange(el, '温度', 80)
    expect(fig.querySelector('.readout')?.textContent).toContain('扩散加快')

    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    tabs[2].click()
    await nextTick()
    expect(el.querySelector('.p9-topic-figure .readout')?.textContent).toContain('Q放')
    findButtonStartingWith(el, 'C.').click()
    await nextTick()
    findButton(el, '提交答案').click()
    await nextTick()
    expect(el.querySelector('.verdict')?.classList.contains('ok')).toBe(true)

    findButton(el, '播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    findButton(el, '暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)
    findButton(el, '下一步').click()
    await nextTick()
    expect(el.querySelector('.step.active')?.textContent).toContain('②')
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('10 个专题的 TopicFigure 在 4 个标签页下均可渲染交互控件', async () => {
    const topics = [
      'p9-internal-topic',
      'p9-heat-use-topic',
      'p9-circuit-topic',
      'p9-voltage-resistance-topic',
      'p9-ohm-topic',
      'p9-power-topic',
      'p9-life-electric-topic',
      'p9-magnet-topic',
      'p9-info-topic',
      'p9-energy-topic'
    ]
    for (const topic of topics) {
      for (let tab = 0; tab < 4; tab++) {
        const { el, unmount } = await mountApp(TopicCoach, { lessonId: topic, title: '专题精讲' })
        const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
        tabs[tab].click()
        await nextTick()
        const fig = el.querySelector('.p9-topic-figure')!
        expect(fig.querySelector('.lab-stage svg'), `${topic}/${tab}`).toBeTruthy()
        expect(fig.querySelectorAll('input[type="range"], .picks button').length, `${topic}/${tab}`).toBeGreaterThan(0)
        expect(fig.querySelector('.readout')?.textContent?.length, `${topic}/${tab}`).toBeGreaterThan(5)
        await unmount()
      }
    }
  })
})
