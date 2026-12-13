import { computed, ref } from 'vue'

export type ThemeChoice = 'dark' | 'light' | 'system'
export type ResolvedTheme = 'dark' | 'light'

const KEY = 'zixue:v1:theme'

function loadChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'dark' || v === 'light' || v === 'system') return v
  } catch {
    /* ignore */
  }
  return 'system'
}

const media =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: light)')
    : null

const systemLight = ref(Boolean(media?.matches))
const choice = ref<ThemeChoice>(loadChoice())

if (media) {
  const onChange = (e: MediaQueryListEvent) => {
    systemLight.value = e.matches
  }
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onChange)
  } else if (typeof (media as MediaQueryList & { addListener?: Function }).addListener === 'function') {
    ;(media as MediaQueryList & { addListener: Function }).addListener(onChange)
  }
}

export const resolvedTheme = computed<ResolvedTheme>(() => {
  if (choice.value === 'system') return systemLight.value ? 'light' : 'dark'
  return choice.value
})

export function applyThemeToDocument() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const theme = resolvedTheme.value
  root.classList.toggle('theme-light', theme === 'light')
  root.classList.toggle('theme-dark', theme === 'dark')
  root.style.colorScheme = theme
}

export function useTheme() {
  function setTheme(next: ThemeChoice) {
    choice.value = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* ignore */
    }
    applyThemeToDocument()
  }
  return { choice, resolved: resolvedTheme, setTheme }
}
