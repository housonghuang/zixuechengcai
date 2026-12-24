<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { registerSW } from 'virtual:pwa-register'
import { getSubject, getSubjectsForGrade, getChaptersForGrade, getAvailableGrades } from './core/registry'
import { DEFAULT_GRADE, isGrade } from './core/grades'
import { getLastGrade, setLastGrade, setLastSubject } from './core/storage/prefs'
import { useWrongBook } from './core/storage/wrongbook'
import { useTheme, applyThemeToDocument, type ThemeChoice } from './core/storage/theme'
import { APP_VERSION, APP_VERSION_TEXT } from './core/version'
import {
  diffManifests,
  formatBytes,
  loadSavedManifest,
  parseManifest,
  saveManifest,
  type BuildManifest
} from './core/updateManifest'

const route = useRoute()
const router = useRouter()

const q = ref('')
function goSearch() {
  const term = q.value.trim()
  if (!term) return
  router.push({ path: '/search', query: { q: term } })
}

function clampFont(n: number) {
  return Math.min(2, Math.max(0, n))
}

const fontLevel = ref(clampFont(Number(localStorage.getItem('zixue:v1:font') ?? 1)))

function setFont(delta: number) {
  fontLevel.value = clampFont(fontLevel.value + delta)
  try {
    localStorage.setItem('zixue:v1:font', String(fontLevel.value))
  } catch {
    /* ignore */
  }
}

const { choice: themeChoice, resolved: resolvedTheme, setTheme } = useTheme()
const themeOptions: { id: ThemeChoice; icon: string; label: string }[] = [
  { id: 'dark', icon: '🌙', label: '深色' },
  { id: 'light', icon: '☀️', label: '浅色' },
  { id: 'system', icon: '💻', label: '跟随系统' }
]
watch(resolvedTheme, () => applyThemeToDocument(), { immediate: true })

const compactMedia =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(max-width: 820px)')
    : null
const isCompact = ref(Boolean(compactMedia?.matches))
const sidebarOpen = ref(false)

function onCompactChange(e: MediaQueryListEvent) {
  isCompact.value = e.matches
  if (!e.matches) sidebarOpen.value = false
}
if (compactMedia) {
  if (typeof compactMedia.addEventListener === 'function') {
    compactMedia.addEventListener('change', onCompactChange)
  } else if (typeof (compactMedia as MediaQueryList & { addListener?: Function }).addListener === 'function') {
    ;(compactMedia as MediaQueryList & { addListener: Function }).addListener(onCompactChange)
  }
}
onBeforeUnmount(() => {
  if (updateMsgTimer) window.clearTimeout(updateMsgTimer)
  if (updatePollTimer) window.clearInterval(updatePollTimer)
  if (!compactMedia) return
  if (typeof compactMedia.removeEventListener === 'function') {
    compactMedia.removeEventListener('change', onCompactChange)
  } else if (typeof (compactMedia as MediaQueryList & { removeListener?: Function }).removeListener === 'function') {
    ;(compactMedia as MediaQueryList & { removeListener: Function }).removeListener(onCompactChange)
  }
})

const wrongBook = useWrongBook()
const unmasteredCount = computed(() => wrongBook.items.filter((i) => !i.mastered).length)

const needRefresh = ref(false)
const checkingUpdate = ref(false)
const updateMessage = ref('')
let swRegistration: ServiceWorkerRegistration | null = null
let updateMsgTimer: number | undefined
let updatePollTimer: number | undefined
let updateInFlight: Promise<unknown> | null = null
let lastAutoUpdateAt = 0

const VERSION_TIMEOUT_MS = 4000
const MANIFEST_TIMEOUT_MS = 6000
const UPDATE_TIMEOUT_MS = 6000
const UPDATE_INSTALL_WAIT_MS = 60_000
const UPDATE_POLL_MS = 250

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    needRefresh.value = true
  },
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return
    swRegistration = registration
    void syncLocalManifest(__APP_VERSION__)
    window.setInterval(autoCheckForUpdate, 60 * 60 * 1000)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') autoCheckForUpdate()
    })
  }
})

function refreshApp() {
  updateSW(true)
}

function dismissUpdate() {
  needRefresh.value = false
}

function flashUpdateMessage(text: string, ms = 3200) {
  updateMessage.value = text
  if (updateMsgTimer) window.clearTimeout(updateMsgTimer)
  updateMsgTimer = window.setTimeout(() => {
    updateMessage.value = ''
  }, ms)
}

/** 复用同一个 update 请求，避免“回到前台”和手动检查同时发起多次更新。 */
function requestUpdate(reg: ServiceWorkerRegistration): Promise<unknown> {
  if (updateInFlight) return updateInFlight
  const next = reg.update()
  updateInFlight = next
  const clear = () => {
    if (updateInFlight === next) updateInFlight = null
  }
  void next.then(clear, clear)
  return next
}

/**
 * 只拉取很小的 version.json 对比版本号，常规检查不下载 sw.js 的预缓存清单。
 * 用 no-store 避免命中 HTTP 缓存，超时后中止，防止 iPad 上一直等待。
 */
async function fetchServerVersion(): Promise<string> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), VERSION_TIMEOUT_MS)
  try {
    const res = await fetch(new URL('version.json', document.baseURI).href, {
      cache: 'no-store',
      signal: controller.signal
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = (await res.json()) as { version?: unknown }
    if (typeof data.version !== 'string' || !data.version) {
      throw new Error('版本信息格式错误')
    }
    return data.version
  } finally {
    window.clearTimeout(timer)
  }
}

async function fetchBuildManifest(): Promise<BuildManifest> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), MANIFEST_TIMEOUT_MS)
  try {
    const res = await fetch(new URL('files.json', document.baseURI).href, {
      cache: 'no-store',
      signal: controller.signal
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const manifest = parseManifest(await res.json())
    if (!manifest) throw new Error('文件清单格式错误')
    return manifest
  } finally {
    window.clearTimeout(timer)
  }
}

/** 记录当前页面版本对应的文件清单（只缓存在本机，用于下一次更新时计算待下载文件）。 */
async function syncLocalManifest(version: string) {
  try {
    const saved = loadSavedManifest()
    if (saved && saved.version === version) return
    const manifest = await fetchBuildManifest()
    if (manifest.version === version) saveManifest(manifest)
  } catch {
    /* 文件清单仅用于展示更新量，失败不影响使用 */
  }
}

/** 对比本地与远端文件清单，返回带更新文件数和预计下载大小的提示。 */
async function describeUpdate(serverVersion: string): Promise<string> {
  try {
    const remote = await fetchBuildManifest()
    const local = loadSavedManifest()
    if (remote.version !== serverVersion || !local || local.version !== __APP_VERSION__) {
      return '发现新版本，正在下载…'
    }
    const diff = diffManifests(local, remote.files)
    if (!diff.count) return '发现新版本，正在下载…'
    return `发现新版本：需更新 ${diff.count} 个文件（约 ${formatBytes(diff.bytes)}），正在下载…`
  } catch {
    return '发现新版本，正在下载…'
  }
}

/** 自动检查：页面回到前台或每小时触发；先对比版本号，有变化才更新 SW，失败静默。 */
function autoCheckForUpdate() {
  if (!swRegistration || !navigator.onLine) return
  const now = Date.now()
  if (now - lastAutoUpdateAt < 60_000) return
  lastAutoUpdateAt = now
  void fetchServerVersion()
    .then((version) => {
      if (version !== __APP_VERSION__ && swRegistration) {
        return requestUpdate(swRegistration)
      }
      return undefined
    })
    .catch(() => {
      /* 自动检查失败不打扰用户，手动检查会给出提示 */
    })
}

/**
 * 主动检查更新：
 * 1. 先请求 version.json 与当前页面构建版本比较；一致时立刻提示“已是最新版本”，
 *    不调用 registration.update()，耗时与预缓存文件数量无关。
 * 2. 版本不同才更新 Service Worker，并观察 waiting / installing 状态；
 *    iPad 独立 PWA 上 registration.update() 可能长时间不返回，设置 6 秒超时，
 *    避免按钮一直停在“正在检查…”。
 */
async function checkForUpdate() {
  if (checkingUpdate.value) return
  if (!swRegistration) {
    flashUpdateMessage('当前环境不支持自动更新')
    return
  }
  if (!navigator.onLine) {
    flashUpdateMessage('当前无网络，请联网后再试')
    return
  }

  const reg = swRegistration
  let finished = false
  let updateResolved = false
  let updateResolvedAt = 0
  let updateStartedAt = 0
  let downloadLabel = '发现新版本，正在下载…'

  const stopPolling = () => {
    if (updatePollTimer) {
      window.clearInterval(updatePollTimer)
      updatePollTimer = undefined
    }
  }
  const finish = (message: string, refresh = false) => {
    if (finished) return
    finished = true
    stopPolling()
    checkingUpdate.value = false
    if (refresh) {
      updateMessage.value = '发现新版本，正在更新…'
      window.setTimeout(() => refreshApp(), 900)
    } else {
      flashUpdateMessage(message)
    }
  }
  const poll = () => {
    if (finished) return
    if (needRefresh.value || reg.waiting) {
      finish('', true)
      return
    }
    if (reg.installing) {
      updateMessage.value = downloadLabel
      // 慢网下载主包可能需要几十秒，继续等待安装完成并自动刷新；超时才转后台
      if (Date.now() - updateStartedAt > UPDATE_INSTALL_WAIT_MS) {
        finish('新版本正在后台下载，完成后会自动提示')
      }
      return
    }
    if (updateResolved && Date.now() - updateResolvedAt > 600) {
      finish('暂未获取到新版本，请稍后重试')
      return
    }
    if (!updateResolved && Date.now() - updateStartedAt > UPDATE_TIMEOUT_MS) {
      finish('网络较慢，已转入后台检查；有新版本会自动提示')
    }
  }

  if (updateMsgTimer) {
    window.clearTimeout(updateMsgTimer)
    updateMsgTimer = undefined
  }
  checkingUpdate.value = true
  updateMessage.value = '正在检查…'

  let serverVersion: string
  try {
    serverVersion = await fetchServerVersion()
  } catch {
    finish('检查失败，请稍后再试')
    return
  }
  if (finished) return

  if (serverVersion === __APP_VERSION__) {
    if (needRefresh.value || reg.waiting) {
      finish('', true)
    } else {
      finish('已是最新版本')
    }
    return
  }

  // 版本号不同：先看文件清单算出本次需要下载的文件数与预计流量（音频不列入），
  // 再让浏览器拉取 sw.js，只下载新增或变更的预缓存资源。
  updateMessage.value = '发现新版本，正在准备更新…'
  downloadLabel = await describeUpdate(serverVersion)
  if (finished) return
  updateMessage.value = downloadLabel
  updateStartedAt = Date.now()
  updatePollTimer = window.setInterval(poll, UPDATE_POLL_MS)
  poll()

  try {
    await Promise.race([
      requestUpdate(reg).then(() => {
        updateResolved = true
        updateResolvedAt = Date.now()
      }),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, UPDATE_TIMEOUT_MS)
      })
    ])
  } catch {
    finish('检查失败，请稍后再试')
  }
}

const availableGrades = computed(() => getAvailableGrades())

const activeGradeId = computed(() => {
  const g = String(route.params.gradeId || '')
  if (availableGrades.value.some((x) => x.id === g)) return g
  const last = getLastGrade()
  if (availableGrades.value.some((x) => x.id === last)) return last
  return availableGrades.value[0]?.id ?? DEFAULT_GRADE
})

const gradeSubjects = computed(() => getSubjectsForGrade(activeGradeId.value))

const activeSubjectId = computed(() => String(route.params.subjectId || ''))
const active = computed(() => {
  const s = getSubject(activeSubjectId.value)
  if (!s) return undefined
  return { ...s, chapters: getChaptersForGrade(s.id, activeGradeId.value) }
})

function onGradeChange(e: Event) {
  const g = (e.target as HTMLSelectElement).value
  setLastGrade(g)
  if (
    activeSubjectId.value &&
    getSubjectsForGrade(g).some((s) => s.id === activeSubjectId.value)
  ) {
    router.push(`/${g}/${activeSubjectId.value}`)
  } else {
    router.push(`/${g}`)
  }
}

const open = reactive<Record<string, boolean>>({})
watch(
  () => active.value?.id,
  () => {
    if (active.value?.chapters[0]) open[active.value.chapters[0].id] = true
  },
  { immediate: true }
)

watch(
  () => [route.params.gradeId, route.params.subjectId],
  () => {
    const g = String(route.params.gradeId || '')
    if (isGrade(g)) setLastGrade(g)
    const s = String(route.params.subjectId || '')
    if (s) setLastSubject(s)
  },
  { immediate: true }
)

function toggle(id: string) {
  const next = !open[id]
  if (isCompact.value) {
    for (const key of Object.keys(open)) open[key] = false
  }
  open[id] = next
}

function toggleSidebar() {
  if (sidebarOpen.value) {
    sidebarOpen.value = false
    return
  }
  sidebarOpen.value = true
  nextTick(() => {
    window.setTimeout(() => {
      document
        .querySelector('.sidebar .lessons a.router-link-active')
        ?.scrollIntoView({ block: 'center' })
    }, 40)
  })
}

function onNavigate(chapterId?: string) {
  if (!isCompact.value) return
  if (chapterId) {
    for (const key of Object.keys(open)) open[key] = false
    open[chapterId] = true
  }
  sidebarOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    if (!isCompact.value) return
    sidebarOpen.value = false
    const chapterId = String(route.params.chapterId || '')
    if (chapterId) {
      for (const key of Object.keys(open)) open[key] = false
      open[chapterId] = true
    }
    nextTick(() => {
      window.setTimeout(() => {
        const content = document.querySelector('.content') as HTMLElement | null
        if (!content) return
        const top = content.getBoundingClientRect().top + window.scrollY - 52
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      }, 30)
    })
  }
)
</script>

<template>
  <div class="app-root" :class="['font-' + fontLevel, 'theme-' + resolvedTheme]">
  <div v-if="needRefresh" class="update-banner">
    <span class="ub-text">🔄 发现新版本</span>
    <button class="ub-btn" @click="refreshApp">点击刷新</button>
    <button class="ub-close" @click="dismissUpdate">稍后</button>
  </div>

  <div class="layout">
    <div class="mobile-bar">
      <RouterLink to="/" class="brand-mobile" @click="onNavigate()">📚 自学成才</RouterLink>
      <button class="menu-btn" @click="toggleSidebar">
        {{ sidebarOpen ? '关闭目录' : '目录' }}
      </button>
    </div>

    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <RouterLink to="/" class="brand">📚 自学成才</RouterLink>

      <div class="grade-row">
        <select class="grade-select" :value="activeGradeId" @change="onGradeChange">
          <option v-for="g in availableGrades" :key="g.id" :value="g.id">{{ g.name }}</option>
        </select>
      </div>

      <RouterLink to="/wrongbook" class="wrong-link">
        <span>📕 错题本</span>
        <span v-if="unmasteredCount" class="wrong-count">{{ unmasteredCount }}</span>
      </RouterLink>

      <RouterLink to="/help" class="help-link">❓ 使用说明</RouterLink>

      <button class="check-update-btn" :disabled="checkingUpdate" @click="checkForUpdate">
        {{ updateMessage || '🔄 检查更新' }}
      </button>
      <div class="app-version" :title="`构建版本号：${APP_VERSION}`">
        当前版本 {{ APP_VERSION_TEXT }}
      </div>

      <form class="side-search" @submit.prevent="goSearch">
        <input v-model="q" placeholder="搜索知识点 / 题目" />
      </form>

      <div class="subjects">
        <RouterLink
          v-for="s in gradeSubjects"
          :key="s.id"
          :to="`/${activeGradeId}/${s.id}`"
          class="pill"
          :class="{ on: activeSubjectId === s.id }"
          :style="{ '--c': s.color }"
          @click="setLastSubject(s.id)"
        >
          <span class="pill-icon">{{ s.icon }}</span>
          <span>{{ s.name }}</span>
        </RouterLink>
      </div>

      <nav v-if="active" class="tree">
        <div v-for="ch in active.chapters" :key="ch.id" class="ch">
          <button class="ch-btn" @click="toggle(ch.id)">
            <span class="ch-title">{{ ch.title }}</span>
            <span class="chev">{{ open[ch.id] ? '▾' : '▸' }}</span>
          </button>
          <ul v-show="open[ch.id]" class="lessons">
            <li v-for="l in ch.lessons" :key="l.id">
              <RouterLink
                :to="`/${activeGradeId}/${active.id}/${ch.id}/${l.id}`"
                @click="onNavigate(ch.id)"
              >
                {{ l.title }}
              </RouterLink>
            </li>
            <li v-if="ch.exercises?.length" class="unit-item">
              <RouterLink
                :to="`/${activeGradeId}/${active.id}/${ch.id}/unit`"
                @click="onNavigate(ch.id)"
              >
                📝 单元过关练习
              </RouterLink>
            </li>
          </ul>
        </div>
        <RouterLink
          v-if="active.exercises && Object.keys(active.exercises).length"
          :to="`/${activeGradeId}/${active.id}/paper`"
          class="paper-side"
          @click="onNavigate()"
        >
          📄 整卷限时训练
        </RouterLink>
        <RouterLink
          v-if="active.exercises && Object.keys(active.exercises).length"
          :to="`/${activeGradeId}/${active.id}/knowledge`"
          class="paper-side knowledge-side"
          @click="onNavigate()"
        >
          🧠 知识点总览
        </RouterLink>
      </nav>
      <p v-else class="hint">选择一个学科查看目录</p>

      <div class="font-ctrl">
        <span>字号</span>
        <button :disabled="fontLevel <= 0" @click="setFont(-1)">A-</button>
        <button :disabled="fontLevel >= 2" @click="setFont(1)">A+</button>
      </div>

      <div class="theme-ctrl">
        <span>主题</span>
        <button
          v-for="t in themeOptions"
          :key="t.id"
          :class="{ on: themeChoice === t.id }"
          :title="t.label"
          :aria-label="t.label"
          :aria-pressed="themeChoice === t.id"
          @click="setTheme(t.id)"
        >
          {{ t.icon }}
        </button>
      </div>
    </aside>

    <main class="content">
      <RouterView />
    </main>
  </div>
  </div>
</template>

<style scoped>
.update-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: calc(8px + env(safe-area-inset-top)) 16px 8px;
  background: #1d4ed8;
  color: #eff6ff;
  font-size: 13.5px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
}
.ub-text {
  font-weight: 700;
}
.ub-btn {
  background: #fbbf24;
  color: #1f2937;
  border: 0;
  border-radius: 8px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.ub-btn:hover {
  background: #f59e0b;
}
.ub-close {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.45);
  color: #dbeafe;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  cursor: pointer;
}
.ub-close:hover {
  background: rgba(255, 255, 255, 0.12);
}
.layout {
  display: flex;
  min-height: 100vh;
}
.mobile-bar {
  display: none;
}
.sidebar {
  width: 286px;
  flex: 0 0 286px;
  background: #0b1220;
  border-right: 1px solid #1e293b;
  padding: 20px 12px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.brand {
  display: block;
  font-weight: 800;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 16px;
  padding: 0 10px 14px;
}
.wrong-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 0 6px 12px;
  padding: 9px 12px;
  border-radius: 10px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #fbbf24;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
}
.wrong-link:hover {
  border-color: #f59e0b;
  background: #2a1a0a;
}
.wrong-count {
  background: #dc2626;
  color: #fff;
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 11px;
}
.help-link {
  display: block;
  margin: 0 6px 12px;
  padding: 9px 12px;
  border-radius: 10px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #93c5fd;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
}
.help-link:hover {
  border-color: #3b82f6;
  background: #172554;
}
.side-search {
  margin: 0 6px 12px;
}
.grade-row {
  margin: 0 6px 10px;
}
.grade-select {
  width: 100%;
  background: #0b1220;
  border: 1px solid #334155;
  color: #e2e8f0;
  border-radius: 9px;
  padding: 8px 10px;
  font-size: 12.5px;
  outline: none;
}
.grade-select:focus {
  border-color: #3b82f6;
}
.side-search input {
  width: 100%;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 9px;
  padding: 8px 12px;
  color: #e2e8f0;
  font-size: 12.5px;
  outline: none;
}
.side-search input:focus {
  border-color: #3b82f6;
}
.font-ctrl {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 16px 6px 0;
  padding-top: 12px;
  border-top: 1px solid #1e293b;
  font-size: 12px;
  color: #64748b;
}
.font-ctrl button {
  background: #1e293b;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 7px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
}
.font-ctrl button:hover:not(:disabled) {
  border-color: #3b82f6;
}
.font-ctrl button:disabled {
  opacity: 0.4;
  cursor: default;
}
.theme-ctrl {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 10px 6px 16px;
  font-size: 12px;
  color: #64748b;
}
.theme-ctrl button {
  width: 32px;
  height: 28px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 7px;
  font-size: 13px;
  cursor: pointer;
}
.theme-ctrl button:hover {
  border-color: #3b82f6;
}
.theme-ctrl button.on {
  background: #172554;
  border-color: #3b82f6;
  box-shadow: 0 0 0 1px #3b82f6 inset;
}
.check-update-btn {
  display: block;
  margin: 0 6px 12px;
  padding: 6px 12px;
  background: transparent;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 10px;
  font-size: 11.5px;
  text-align: left;
  cursor: pointer;
}
.check-update-btn:hover:not(:disabled) {
  border-color: #3b82f6;
  color: #bfdbfe;
  background: #172554;
}
.check-update-btn:disabled {
  opacity: 0.7;
  cursor: default;
}
.app-version {
  margin: -6px 6px 12px;
  font-size: 11px;
  color: #64748b;
  user-select: none;
}
.app-root {
  min-height: 100vh;
}
.subjects {
  display: flex;
  gap: 6px;
  padding: 0 6px 14px;
  flex-wrap: wrap;
  border-bottom: 1px solid #1e293b;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #94a3b8;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #1e293b;
  transition: 0.2s;
}
.pill:hover {
  color: #e2e8f0;
  border-color: #334155;
}
.pill.on {
  color: #fff;
  background: color-mix(in srgb, var(--c) 24%, transparent);
  border-color: var(--c);
}
.pill-icon {
  font-size: 14px;
}
.tree {
  padding-top: 12px;
}
.ch + .ch {
  margin-top: 6px;
}
.ch-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: none;
  border: 0;
  color: #cbd5e1;
  font-size: 13.5px;
  font-weight: 700;
  padding: 9px 10px;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
}
.ch-btn:hover {
  background: #1e293b;
}
.chev {
  color: #64748b;
}
.lessons {
  list-style: none;
  margin: 2px 0 0;
  padding: 0 0 0 8px;
}
.lessons a {
  display: block;
  color: #94a3b8;
  text-decoration: none;
  font-size: 13px;
  padding: 7px 12px;
  border-radius: 8px;
  border-left: 2px solid transparent;
}
.lessons a:hover {
  color: #e2e8f0;
  background: #1e293b;
}
.lessons a.router-link-active {
  color: #60a5fa;
  background: #172554;
  border-left-color: #3b82f6;
}
.unit-item {
  margin-top: 6px;
}
.unit-item a {
  color: #fbbf24;
  font-weight: 700;
}
.unit-item a:hover {
  background: #451a03;
  color: #fde68a;
}
.unit-item a.router-link-active {
  color: #fbbf24;
  background: #451a03;
  border-left-color: #f59e0b;
}
.paper-side {
  display: block;
  margin: 14px 6px 0;
  padding: 9px 12px;
  border-radius: 10px;
  background: #172554;
  border: 1px solid #1e3a8a;
  color: #93c5fd;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
}
.paper-side:hover {
  background: #1e3a8a;
  color: #dbeafe;
}
.paper-side.router-link-active {
  background: #1d4ed8;
  border-color: #3b82f6;
  color: #eff6ff;
}
.knowledge-side {
  margin-top: 8px;
  background: #172554;
  border-color: #1e3a8a;
  color: #93c5fd;
}
.knowledge-side:hover {
  background: #1e3a8a;
  color: #dbeafe;
}
.knowledge-side.router-link-active {
  background: #1e40af;
  border-color: #3b82f6;
  color: #eff6ff;
}
.hint {
  color: #64748b;
  font-size: 13px;
  padding: 16px 10px;
}
.content {
  flex: 1;
  min-width: 0;
  padding: 32px 40px 64px;
  max-width: 1000px;
}
@media (max-width: 820px) {
  .layout {
    flex-direction: column;
  }
  .mobile-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    position: sticky;
    top: 0;
    z-index: 1100;
    padding: calc(8px + env(safe-area-inset-top)) 14px 8px;
    background: #0b1220;
    border-bottom: 1px solid #1e293b;
  }
  .brand-mobile {
    color: #e2e8f0;
    text-decoration: none;
    font-weight: 800;
    font-size: 15px;
  }
  .menu-btn {
    background: #1e293b;
    border: 1px solid #334155;
    color: #93c5fd;
    border-radius: 8px;
    padding: 6px 13px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }
  .sidebar {
    display: none;
    width: auto;
    flex: none;
    height: auto;
    position: static;
    border-right: 0;
    border-bottom: 1px solid #1e293b;
  }
  .sidebar.open {
    display: block;
    position: fixed;
    top: calc(48px + env(safe-area-inset-top));
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1000;
    overflow-y: auto;
    padding: 12px 12px calc(24px + env(safe-area-inset-bottom));
    background: #0b1220;
    height: auto;
  }
  .content {
    padding: 18px 16px 48px;
  }
}
</style>
