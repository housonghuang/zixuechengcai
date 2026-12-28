import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick } from 'vue'
import CylinderNet from '../../src/subjects/primary-math-2/anim/CylinderNet.vue'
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

function progressPct(el: Element): number {
  const bar = el.querySelector('.progress i') as HTMLElement
  return parseFloat(bar.style.width || '0')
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

async function mountCylinderNet() {
  const el = document.createElement('div')
  document.body.appendChild(el)
  const app = createApp(CylinderNet)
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

describe('小学数学六下：圆柱侧面展开图动画', () => {
  it('已注册到「圆柱的认识」小节', () => {
    const lessons = primaryMath2.chapters.flatMap((c) => c.lessons)
    const lesson = lessons.find((l) => l.id === 'pm2-cylinder-know')
    expect(lesson?.anims).toContain('cylinder-know')
    expect(primaryMath2.anims?.['cylinder-know']).toBeTruthy()
  })

  it('三种剪法都有播放、暂停、重置与四档倍速', async () => {
    const { el, unmount } = await mountCylinderNet()
    const tabs = [...el.querySelectorAll('.tabs button')] as HTMLButtonElement[]
    expect(tabs.map((b) => b.textContent?.trim())).toEqual(['沿高剪开', '斜着剪开', '不规则剪开'])
    const speeds = [...el.querySelectorAll('.speed-buttons button')].map((b) => b.textContent?.trim())
    expect(speeds).toEqual(['0.2×', '0.5×', '1×', '2×'])

    for (const btn of tabs) {
      btn.click()
      await nextTick()
      expect(el.querySelector('svg[role="img"]')).toBeTruthy()
      expect(findButton(el, '▶ 播放')).toBeTruthy()
      expect(findButton(el, '↺ 重置')).toBeTruthy()
      expect(progressPct(el)).toBe(0)

      const initialHtml = el.querySelector('.player')!.innerHTML
      findButton(el, '▶ 播放').click()
      await nextTick()
      expect(findButton(el, '⏸ 暂停').classList.contains('on')).toBe(true)
      expect(frames.size).toBeGreaterThan(0)

      let now = 1000
      flushFrame(now)
      for (let i = 0; i < 12; i++) {
        now += 50
        flushFrame(now)
      }
      await nextTick()
      expect(progressPct(el)).toBeCloseTo(12, 1)
      expect(el.querySelector('.player')!.innerHTML).not.toBe(initialHtml)

      const speed2 = findButton(el, '2×')
      speed2.click()
      await nextTick()
      expect(speed2.classList.contains('on')).toBe(true)
      now += 50
      flushFrame(now)
      await nextTick()
      expect(progressPct(el)).toBeCloseTo(14, 1)

      findButton(el, '⏸ 暂停').click()
      await nextTick()
      expect(findButton(el, '▶ 播放')).toBeTruthy()
      expect(frames.size).toBe(0)

      findButton(el, '↺ 重置').click()
      await nextTick()
      findButton(el, '1×').click()
      await nextTick()
      expect(el.querySelector('.player')!.innerHTML).toBe(initialHtml)
    }
    await unmount()
  })

  it('一键展开显示长方形、正方形、平行四边形和拼接结果', async () => {
    const { el, unmount } = await mountCylinderNet()
    findButton(el, '⏭ 一键展开').click()
    await nextTick()
    let text = el.querySelector('svg')!.textContent ?? ''
    expect(text).toContain('长 = 底面周长 = 12.56 cm')
    expect(text).toContain('宽 = 高 = 5 cm')
    expect(el.querySelector('.readout')!.textContent).toContain('长方形')

    findButtonContaining(el, '底面周长 = 高').click()
    await nextTick()
    text = el.querySelector('svg')!.textContent ?? ''
    expect(text).toContain('正方形')
    expect(text).toContain('长 = 底面周长 = 6.28 cm')
    expect(text).toContain('宽 = 高 = 6.28 cm')
    expect(el.querySelector('.readout')!.textContent).toContain('正方形')

    findButton(el, '斜着剪开').click()
    await nextTick()
    expect(progressPct(el)).toBe(0)
    findButton(el, '⏭ 一键展开').click()
    await nextTick()
    text = el.querySelector('svg')!.textContent ?? ''
    expect(text).toContain('平行四边形')
    expect(text).toContain('底 = 底面周长 = 6.28 cm')
    expect(text).toContain('高 = 6.28 cm')

    findButton(el, '不规则剪开').click()
    await nextTick()
    findButton(el, '⏭ 一键展开').click()
    await nextTick()
    text = el.querySelector('svg')!.textContent ?? ''
    expect(text).toContain('拼成长方形')
    expect(text).toContain('长 = 底面周长 = 6.28 cm')
    expect(el.querySelector('.readout')!.textContent).toContain('不规则图形')
    expect(el.querySelectorAll('.cn-piece').length).toBe(2)
    await unmount()
  })

  it('拖动滑块会更新周长并重置进度，卸载时清理 rAF', async () => {
    const { el, unmount } = await mountCylinderNet()
    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)

    const range = el.querySelector('input[aria-label="底面半径"]') as HTMLInputElement
    range.value = '1.5'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(el.querySelector('.readout')!.textContent).toContain('底面周长 C = 2πr = 9.42 cm')
    expect(progressPct(el)).toBe(0)
    expect(frames.size).toBe(0)

    findButton(el, '▶ 播放').click()
    await nextTick()
    expect(frames.size).toBeGreaterThan(0)
    await unmount()
    expect(frames.size).toBe(0)
  })

  it('不规则剪开在半途显示不规则图形，继续播放后拼成长方形', async () => {
    const { el, unmount } = await mountCylinderNet()
    findButton(el, '不规则剪开').click()
    await nextTick()
    findButton(el, '▶ 播放').click()
    await nextTick()
    let now = 0
    flushFrame(now)
    // 约 3 秒（进度 0.6，已展开并开始平移拼接）
    for (let i = 0; i < 60; i++) {
      now += 50
      flushFrame(now)
    }
    await nextTick()
    expect(el.querySelectorAll('.cn-piece').length).toBe(2)
    expect(el.querySelector('svg')!.textContent).toContain('平移拼接')
    for (let i = 0; i < 45; i++) {
      now += 50
      flushFrame(now)
    }
    await nextTick()
    expect(el.querySelector('svg')!.textContent).toContain('拼成了一个长方形')
    expect(el.querySelector('svg')!.textContent).toContain('拼成长方形')
    await unmount()
  })
})
