import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

type Listener = (e: { matches: boolean }) => void

function mediaMock(matches: boolean, mode: 'modern' | 'legacy' | 'none' = 'modern') {
  const listeners: Listener[] = []
  const mql: Record<string, unknown> = {
    matches,
    media: '(prefers-color-scheme: light)'
  }
  if (mode === 'modern') {
    mql.addEventListener = (_t: string, cb: Listener) => listeners.push(cb)
    mql.removeEventListener = vi.fn()
  }
  if (mode === 'legacy') {
    mql.addListener = (cb: Listener) => listeners.push(cb)
    mql.removeListener = vi.fn()
  }
  return { mql, listeners }
}

async function loadTheme() {
  vi.resetModules()
  return import('../../../src/core/storage/theme')
}

describe('theme storage', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.documentElement.style.colorScheme = ''
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('没有保存主题时默认跟随系统', async () => {
    const { mql } = mediaMock(true)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    expect(theme.useTheme().choice.value).toBe('system')
    expect(theme.resolvedTheme.value).toBe('light')
  })

  it('读取已保存的深色/浅色选择', async () => {
    const { mql } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    localStorage.setItem('zixue:v1:theme', 'dark')
    let theme = await loadTheme()
    expect(theme.useTheme().choice.value).toBe('dark')
    expect(theme.resolvedTheme.value).toBe('dark')

    localStorage.setItem('zixue:v1:theme', 'light')
    theme = await loadTheme()
    expect(theme.resolvedTheme.value).toBe('light')
  })

  it('非法保存值回退到跟随系统', async () => {
    const { mql } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    localStorage.setItem('zixue:v1:theme', 'blue')
    const theme = await loadTheme()
    expect(theme.useTheme().choice.value).toBe('system')
  })

  it('系统主题变化时同步更新', async () => {
    const { mql, listeners } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    expect(theme.resolvedTheme.value).toBe('dark')
    listeners.forEach((cb) => cb({ matches: true }))
    expect(theme.resolvedTheme.value).toBe('light')
  })

  it('切换主题会写入 localStorage 并更新文档 class', async () => {
    const { mql } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    theme.useTheme().setTheme('light')
    expect(localStorage.getItem('zixue:v1:theme')).toBe('light')
    expect(theme.useTheme().choice.value).toBe('light')
    expect(document.documentElement.classList.contains('theme-light')).toBe(true)
    expect(document.documentElement.classList.contains('theme-dark')).toBe(false)
    expect(document.documentElement.style.colorScheme).toBe('light')

    theme.useTheme().setTheme('dark')
    expect(document.documentElement.classList.contains('theme-dark')).toBe(true)
    expect(document.documentElement.classList.contains('theme-light')).toBe(false)
    expect(document.documentElement.style.colorScheme).toBe('dark')
  })

  it('写入失败时不影响主题切换', async () => {
    const { mql } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => theme.useTheme().setTheme('light')).not.toThrow()
    expect(theme.useTheme().choice.value).toBe('light')
  })

  it('没有 document 时应用主题安全返回', async () => {
    const { mql } = mediaMock(false)
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    vi.stubGlobal('document', undefined)
    expect(() => theme.applyThemeToDocument()).not.toThrow()
  })

  it('不支持 matchMedia 时按深色处理', async () => {
    vi.stubGlobal('matchMedia', undefined)
    const theme = await loadTheme()
    expect(theme.resolvedTheme.value).toBe('dark')
  })

  it('兼容旧版 addListener 接口', async () => {
    const { mql, listeners } = mediaMock(false, 'legacy')
    const addListener = vi.fn((cb: Listener) => listeners.push(cb))
    mql.addListener = addListener
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    expect(addListener).toHaveBeenCalled()
    expect(theme.resolvedTheme.value).toBe('dark')
  })

  it('媒体查询既没有 addEventListener 也没有 addListener 时不报错', async () => {
    const { mql } = mediaMock(true, 'none')
    vi.stubGlobal('matchMedia', vi.fn(() => mql))
    const theme = await loadTheme()
    expect(theme.resolvedTheme.value).toBe('light')
  })
})
