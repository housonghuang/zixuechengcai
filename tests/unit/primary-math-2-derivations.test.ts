import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type Component } from 'vue'
import CylinderSurface from '../../src/subjects/primary-math-2/anim/CylinderSurface.vue'
import CylinderVolume from '../../src/subjects/primary-math-2/anim/CylinderVolume.vue'
import ConeSurface from '../../src/subjects/primary-math-2/anim/ConeSurface.vue'
import ConeVolume from '../../src/subjects/primary-math-2/anim/ConeVolume.vue'
import CylinderConeLab from '../../src/subjects/primary-math-2/anim/CylinderConeLab.vue'
import { primaryMath2 } from '../../src/subjects/primary-math-2'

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
  const btn = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)
  if (!btn) throw new Error(`未找到按钮：${text}`)
  return btn as HTMLButtonElement
}

function findButtonContaining(el: Element, text: string): HTMLButtonElement {
  const btn = [...el.querySelectorAll('button')].find((b) => b.textContent?.includes(text))
  if (!btn) throw new Error(`未找到按钮：${text}`)
  return btn as HTMLButtonElement
}

function progressPct(el: Element): number {
  const bar = el.querySelector('.progress i') as HTMLElement
  return parseFloat(bar.style.width || '0')
}

async function mount(component: Component) {
  const el = document.createElement('div')
  el.className = 'app-root theme-light'
  document.body.appendChild(el)
  const app = createApp(component)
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

beforeEach(() => {
  installRaf()
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('六下圆柱与圆锥：公式推导动画', () => {
  it('认识与推导动画注册为同一个统一组件，并按小节传入默认标签', () => {
    const lessons = primaryMath2.chapters.flatMap((c) => c.lessons)
    const animsOf = (id: string) => lessons.find((l) => l.id === id)?.anims ?? []
    const lessonAnimKeys = (id: string) => animsOf(id).filter((a) => !a.endsWith('-coach'))
    expect(lessonAnimKeys('pm2-cylinder-know')).toEqual(['cylinder-know'])
    expect(lessonAnimKeys('pm2-cylinder-surface')).toEqual(['cylinder-surface'])
    expect(lessonAnimKeys('pm2-cylinder-volume')).toEqual(['cylinder-volume'])
    expect(lessonAnimKeys('pm2-cone-know')).toEqual(['cone-know'])
    expect(lessonAnimKeys('pm2-cone-volume')).toEqual(['cone-volume'])
    const expectedTabs: Record<string, string> = {
      'cylinder-know': 'cylinder-know',
      'cylinder-surface': 'cylinder-surface',
      'cylinder-volume': 'cylinder-volume',
      'cone-know': 'cone-know',
      'cone-volume': 'cone-volume'
    }
    for (const [key, tab] of Object.entries(expectedTabs)) {
      const def = primaryMath2.anims?.[key]
      expect(def, key).toBeTruthy()
      expect(def?.component).toBe(primaryMath2.anims?.['cylinder-know']?.component)
      expect(def?.props?.initialTab, key).toBe(tab)
    }
  })

  it('统一组件有 7 个标签页，并默认选中当前小节对应的标签', async () => {
    const labels = ['圆柱的认识', '圆柱侧面展开图', '圆柱的表面积', '圆柱的体积', '圆锥的认识', '圆锥的表面积', '圆锥的体积']
    for (const [initialTab, expected] of [
      ['cylinder-know', '圆柱的认识'],
      ['cylinder-surface', '圆柱的表面积'],
      ['cylinder-volume', '圆柱的体积'],
      ['cone-know', '圆锥的认识'],
      ['cone-volume', '圆锥的体积']
    ] as const) {
      const el = document.createElement('div')
      document.body.appendChild(el)
      const app = createApp(CylinderConeLab, { initialTab })
      app.mount(el)
      await nextTick()
      const tabs = [...el.querySelectorAll('.lab-tabs button')] as HTMLButtonElement[]
      expect(tabs.map((b) => b.textContent?.trim())).toEqual(labels)
      const active = tabs.find((b) => b.classList.contains('on'))
      expect(active?.textContent?.trim(), initialTab).toBe(expected)
      expect(el.querySelector('.lab-body svg[role="img"]')).toBeTruthy()
      app.unmount()
      el.remove()
    }
  })

  it('切换统一组件标签会显示对应演示', async () => {
    const { el, unmount } = await mount(CylinderConeLab)
    expect(el.querySelector('.lab-body')!.textContent).toContain('圆柱的认识')
    const tabs = [...el.querySelectorAll('.lab-tabs button')] as HTMLButtonElement[]
    tabs.find((b) => b.textContent?.trim() === '圆柱的表面积')!.click()
    await nextTick()
    expect(el.querySelector('.lab-body')!.textContent).toContain('圆柱的表面积 · 展开推导')
    tabs.find((b) => b.textContent?.trim() === '圆锥的表面积')!.click()
    await nextTick()
    expect(el.querySelector('.lab-body')!.textContent).toContain('圆锥的表面积 · 展开推导')
    tabs.find((b) => b.textContent?.trim() === '圆柱侧面展开图')!.click()
    await nextTick()
    expect(el.querySelector('.lab-body')!.textContent).toContain('圆柱侧面展开图')
    await unmount()
  })

  const components: Array<[string, Component, string]> = [
    ['CylinderSurface', CylinderSurface, '长 = 底面周长'],
    ['CylinderVolume', CylinderVolume, '长 ≈ πr'],
    ['ConeSurface', ConeSurface, '弧长 = 底面周长'],
    ['ConeVolume', ConeVolume, '3 次正好倒满']
  ]

  it.each(components)('%s 支持播放/暂停/重置/四档倍速与一键完成', async (_name, component, finalText) => {
    const { el, unmount } = await mount(component)
    expect(el.querySelector('svg[role="img"]')).toBeTruthy()
    expect(findButton(el, '▶ 播放')).toBeTruthy()
    expect(findButton(el, '↺ 重置')).toBeTruthy()
    const speeds = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speeds).toEqual(['0.2×', '0.5×', '1×', '2×'])
    expect(progressPct(el)).toBe(0)

    const initialHtml = el.querySelector('.player')!.innerHTML
    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    let now = 1000
    flushFrame(now)
    for (let i = 0; i < 12; i++) {
      now += 50
      flushFrame(now)
    }
    await nextTick()
    expect(progressPct(el)).toBeGreaterThan(0)
    expect(el.querySelector('.player')!.innerHTML).not.toBe(initialHtml)

    const speed2 = findButton(el, '2×')
    speed2.click()
    await nextTick()
    expect(speed2.classList.contains('on')).toBe(true)
    const before = progressPct(el)
    now += 50
    flushFrame(now)
    await nextTick()
    expect(progressPct(el)).toBeGreaterThan(before)

    findButton(el, '⏸ 暂停').click()
    await nextTick()
    expect(frames.size).toBe(0)

    findButton(el, '↺ 重置').click()
    await nextTick()
    findButton(el, '1×').click()
    await nextTick()
    expect(progressPct(el)).toBe(0)
    expect(el.querySelector('.player')!.innerHTML).toBe(initialHtml)

    // 一键完成会直接显示推导结果
    const allBtn = [...el.querySelectorAll('.picks button')].find((b) =>
      b.textContent?.includes('一键')
    ) as HTMLButtonElement
    expect(allBtn).toBeTruthy()
    allBtn.click()
    await nextTick()
    expect(progressPct(el)).toBeCloseTo(100, 1)
    expect(el.querySelector('svg')!.textContent ?? '').toContain(finalText)
    await unmount()
  })

  it('CylinderSurface 切换情境公式不同，滑块更新数值并重置', async () => {
    const { el, unmount } = await mount(CylinderSurface)
    findButton(el, '⏭ 一键展开').click()
    await nextTick()
    expect(el.querySelector('.formula')!.textContent).toContain('S表 = S侧 + 2S底')
    expect(el.querySelector('.formula')!.textContent).toContain('87.92')

    findButton(el, '无盖（1 个底面）').click()
    await nextTick()
    expect(el.querySelector('.formula')!.textContent).toContain('S表 = S侧 + S底')
    expect(el.querySelector('.formula')!.textContent).toContain('75.36')

    findButton(el, '通风管（只算侧面）').click()
    await nextTick()
    expect(el.querySelector('.formula')!.textContent).toContain('S侧 = Ch')
    expect(el.querySelector('.formula')!.textContent).toContain('62.8')

    const range = el.querySelector('input[aria-label="底面半径"]') as HTMLInputElement
    range.value = '1.5'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(progressPct(el)).toBe(0)
    expect(el.querySelector('.readout')!.textContent).toContain('47.1')
    await unmount()
  })

  it('CylinderVolume 调整份数与滑块会重置，并展示切拼公式', async () => {
    const { el, unmount } = await mount(CylinderVolume)
    findButton(el, '⏭ 一键拼好').click()
    await nextTick()
    expect(el.querySelector('svg')!.textContent).toContain('长 ≈ πr')
    expect(el.querySelector('.formula')!.textContent).toContain('πr²h')
    expect(el.querySelector('.readout')!.textContent).toContain('62.8')

    findButton(el, '24 份').click()
    await nextTick()
    expect(progressPct(el)).toBe(0)
    expect(el.querySelectorAll('.cyv-top').length).toBe(24)
    expect(el.querySelectorAll('.cyv-side').length).toBe(24)

    const range = el.querySelector('input[aria-label="圆柱的高"]') as HTMLInputElement
    range.value = '6'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(el.querySelector('.readout')!.textContent).toContain('75.36')
    await unmount()
  })

  it('ConeSurface 默认 3-4-5 展示扇形与底面，滑块更新母线长', async () => {
    const { el, unmount } = await mount(ConeSurface)
    findButton(el, '⏭ 一键展开').click()
    await nextTick()
    expect(el.querySelector('svg')!.textContent).toContain('弧长 = 底面周长 2πr = 18.84 cm')
    expect(el.querySelector('.readout')!.textContent).toContain('母线 l = √(r²+h²) = 5 cm')
    expect(el.querySelector('.readout')!.textContent).toContain('S表 = 75.36 cm²')

    const range = el.querySelector('input[aria-label="底面半径"]') as HTMLInputElement
    range.value = '2'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(progressPct(el)).toBe(0)
    expect(el.querySelector('.readout')!.textContent).toContain('母线 l = √(r²+h²) = 4.47 cm')
    await unmount()
  })

  it('ConeVolume 播放到 3 次倒满并更新公式，滑块重置', async () => {
    const { el, unmount } = await mount(ConeVolume)
    findButton(el, '▶ 播放').click()
    await nextTick()
    let now = 1000
    flushFrame(now)
    for (let i = 0; i < 90; i++) {
      now += 50
      flushFrame(now)
    }
    await nextTick()
    expect(el.querySelector('svg')!.textContent).toContain('倒')
    expect(el.querySelector('.readout')!.textContent).toContain('56.52')

    const range = el.querySelector('input[aria-label="高"]') as HTMLInputElement
    range.value = '3'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(progressPct(el)).toBe(0)
    expect(el.querySelector('.readout')!.textContent).toContain('28.26')
    await unmount()
  })
})
