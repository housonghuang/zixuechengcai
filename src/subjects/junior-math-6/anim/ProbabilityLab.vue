<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'event' | 'concept' | 'list' | 'frequency'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'event', label: '随机事件' },
  { value: 'concept', label: '概率' },
  { value: 'list', label: '用列举法求概率' },
  { value: 'frequency', label: '用频率估计概率' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'event')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '概率实验室')

const red = ref(3)
const white = ref(2)
const redSectors = ref(3)
const caseIdx = ref(1)
const expN = ref(200)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5600, (p) => { t.value = p })

const effRed = computed(() => Number(red.value))
const effWhite = computed(() => Number(white.value))
const totalBalls = computed(() => Math.max(1, effRed.value + effWhite.value))
const pRed = computed(() => effRed.value / totalBalls.value)

const effRedSectors = computed(() => (playing.value ? 1 + 10 * pingPong(t.value) : Number(redSectors.value)))
const sectorCount = 12
const sectorPaths = computed(() => {
  const cx = 190
  const cy = 155
  const r = 105
  const n = sectorCount
  const redCount = Math.min(n, Math.max(1, Math.round(effRedSectors.value)))
  return Array.from({ length: n }, (_, i) => {
    const a0 = (i * 2 * Math.PI) / n - Math.PI / 2
    const a1 = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2
    const x0 = cx + r * Math.cos(a0)
    const y0 = cy + r * Math.sin(a0)
    const x1 = cx + r * Math.cos(a1)
    const y1 = cy + r * Math.sin(a1)
    return { d: `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`, red: i < redCount }
  })
})

const listCases = [
  { label: '两枚都正面', good: [0], text: '（正，正）', prob: 1 / 4 },
  { label: '一正一反', good: [1, 2], text: '（正，反）、（反，正）', prob: 2 / 4 },
  { label: '至少一枚正面', good: [0, 1, 2], text: '3 种结果', prob: 3 / 4 },
  { label: '两枚都反面', good: [3], text: '（反，反）', prob: 1 / 4 }
]
const effCaseIdx = computed(() => {
  if (playing.value) return 1 + Math.min(2, Math.floor(Math.abs(pingPong(t.value)) * 3))
  return Math.max(1, Math.min(4, Math.round(Number(caseIdx.value))))
})
const currentCase = computed(() => listCases[effCaseIdx.value - 1])
const coinOutcomes = [
  { key: 0, text: '（正，正）', x: 70, y: 70 },
  { key: 1, text: '（正，反）', x: 340, y: 70 },
  { key: 2, text: '（反，正）', x: 70, y: 190 },
  { key: 3, text: '（反，反）', x: 340, y: 190 }
]
function isGood(key: number) {
  return currentCase.value.good.includes(key)
}

/* 频率估计 */
const effN = computed(() => {
  if (playing.value) return 10 + Math.floor(990 * t.value)
  return Math.max(10, Math.round(Number(expN.value)))
})
const freqCurve = computed(() => {
  const base = effN.value
  const samples = 80
  const maxN = 1000
  return Array.from({ length: samples + 1 }, (_, i) => {
    const n = 10 + (maxN - 10) * (i / samples)
    const f = 0.5 + (0.5 * Math.sin(n * 0.17) + 0.3 * Math.cos(n * 0.31)) / Math.sqrt(n)
    return { n, f: Math.max(0.05, Math.min(0.95, f)), active: n <= base + 1e-6 }
  })
})
const currentFreq = computed(() => {
  const n = effN.value
  const f = 0.5 + (0.5 * Math.sin(n * 0.17) + 0.3 * Math.cos(n * 0.31)) / Math.sqrt(Math.max(1, n))
  return Math.max(0.05, Math.min(0.95, f))
})
const freqPoints = computed(() =>
  freqCurve.value.map((pt) => `${(50 + (pt.n / 1000) * 500).toFixed(1)},${(260 - ((pt.f - 0.05) / 0.9) * 220).toFixed(1)}`).join(' ')
)
const activeFreqPoints = computed(() =>
  freqCurve.value
    .filter((pt) => pt.active)
    .map((pt) => `${(50 + (pt.n / 1000) * 500).toFixed(1)},${(260 - ((pt.f - 0.05) / 0.9) * 220).toFixed(1)}`)
    .join(' ')
)

const formula = computed(() => {
  if (tab.value === 'event') {
    const r = effRed.value
    const w = effWhite.value
    return `袋中红球 ${fmtNum(r, 0)} 个、白球 ${fmtNum(w, 0)} 个：摸到红球是随机事件；红球${r > w ? '多于' : r === w ? '等于' : '少于'}白球，摸到红球的可能${r > w ? '较大' : r === w ? '与白球相同' : '较小'}`
  }
  if (tab.value === 'concept') {
    const r = Math.round(effRedSectors.value)
    return `转盘等分 ${sectorCount} 份，红色占 ${r} 份 ⇒ P(停在红色) = ${r}/${sectorCount} = ${fmtNum(r / sectorCount, 3)}`
  }
  if (tab.value === 'list') {
    return `同时抛两枚硬币，共 4 种等可能结果；${currentCase.value.label} 包含 ${currentCase.value.good.length} 种 ⇒ P = ${currentCase.value.good.length}/4 = ${fmtNum(currentCase.value.prob, 2)}`
  }
  return `抛硬币试验：试验次数 n = ${fmtNum(effN.value, 0)}，正面频率 = ${fmtNum(currentFreq.value, 3)}，随 n 增大稳定在 0.5 附近`
})
const notes = computed(() => {
  if (tab.value === 'event') return '必然事件和不可能事件统称确定性事件；随机事件可能发生也可能不发生。可能性很小的事件仍可能发生；比较摸球可能性大小时，球除颜色外要相同。'
  if (tab.value === 'concept') return '等可能事件的概率 P(A) = m/n；必然事件概率为 1，不可能事件概率为 0，随机事件概率在 0 与 1 之间。概率只表示可能性大小，不表示一次试验一定发生。'
  if (tab.value === 'list') return '两步试验可用列表法，两步及以上可用树状图法。注意同色球要编号、放回与不放回的区别，以及“正反”“反正”是两种不同结果。游戏双方获胜概率相等才公平。'
  return '大量重复试验中，事件发生的频率会稳定在某个常数附近，可用这个稳定值估计概率。频率是试验值，概率是确定值；试验次数越多，频率通常越稳定。'
})

watch(tab, () => {
  stop()
  t.value = 0
})
function resetAll() {
  resetLoop()
  red.value = 3
  white.value = 2
  redSectors.value = 3
  caseIdx.value = 1
  expN.value = 200
}
</script>

<template>
  <div class="player jm6-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动滑块或播放，观察概率与频率的变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg v-if="tab === 'event'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="随机事件动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <rect x="80" y="60" width="220" height="190" rx="24" class="lab-bag" />
      <text x="190" y="44" text-anchor="middle" font-size="13" fill="var(--j6-blue)">不透明袋子</text>
      <g v-for="i in Math.min(10, Math.round(effRed))" :key="'r' + i">
        <circle :cx="104 + ((i - 1) % 5) * 42" :cy="100 + Math.floor((i - 1) / 5) * 46" r="15" class="lab-ball-red" />
      </g>
      <g v-for="i in Math.min(10, Math.round(effWhite))" :key="'w' + i">
        <circle :cx="104 + ((i - 1) % 5) * 42" :cy="196 + Math.floor((i - 1) / 5) * 38" r="15" class="lab-ball-white" />
      </g>
      <text x="390" y="86" text-anchor="middle" font-size="13" fill="var(--j6-amber)">红球 {{ fmtNum(effRed, 0) }} 个，白球 {{ fmtNum(effWhite, 0) }} 个</text>
      <text x="390" y="124" text-anchor="middle" font-size="13" fill="var(--j6-green)">摸到红球：随机事件</text>
      <text x="390" y="152" text-anchor="middle" font-size="12" class="lab-faint">摸到红球或白球：必然事件</text>
      <text x="390" y="180" text-anchor="middle" font-size="12" class="lab-faint">摸到黑球：不可能事件</text>
      <text x="390" y="214" text-anchor="middle" font-size="12" fill="var(--j6-amber)">P(红球) = {{ fmtNum(pRed, 3) }}</text>
      <text x="390" y="242" text-anchor="middle" font-size="12" class="lab-faint">数量越多，摸到的可能性越大</text>
    </svg>

    <svg v-else-if="tab === 'concept'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="转盘概率动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <path v-for="(s, i) in sectorPaths" :key="i" :d="s.d" :class="s.red ? 'lab-ball-red-sector' : 'lab-sector-blue'" />
      <circle cx="190" cy="155" r="12" class="lab-point-amber" />
      <line x1="190" y1="155" x2="272" y2="92" stroke="var(--j6-amber)" stroke-width="5" stroke-linecap="round" />
      <circle cx="272" cy="92" r="6" class="lab-point" />
      <text x="430" y="86" text-anchor="middle" font-size="13" fill="var(--j6-amber)">红色份数 = {{ Math.round(effRedSectors) }}</text>
      <text x="430" y="118" text-anchor="middle" font-size="13" fill="var(--j6-green)">总份数 = {{ sectorCount }}</text>
      <text x="430" y="156" text-anchor="middle" font-size="14" fill="var(--j6-amber)">P(红色) = {{ Math.round(effRedSectors) }}/{{ sectorCount }} = {{ fmtNum(Math.round(effRedSectors) / sectorCount, 3) }}</text>
      <text x="430" y="192" text-anchor="middle" font-size="12" class="lab-faint">等可能结果：指针落在每一份的可能性相同</text>
      <text x="430" y="222" text-anchor="middle" font-size="12" class="lab-faint">0 ≤ P(A) ≤ 1，必然事件为 1，不可能事件为 0</text>
    </svg>

    <svg v-else-if="tab === 'list'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="列举法求概率动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <g v-for="o in coinOutcomes" :key="o.key">
        <rect :x="o.x" :y="o.y" width="220" height="84" rx="14" :class="isGood(o.key) ? 'lab-area-green' : 'lab-area-blue'" />
        <rect :x="o.x" :y="o.y" width="220" height="84" rx="14" fill="none" :stroke="isGood(o.key) ? 'var(--j6-green)' : 'var(--j6-blue)'" stroke-width="2" />
        <text :x="o.x + 110" :y="o.y + 36" text-anchor="middle" font-size="13" :fill="isGood(o.key) ? 'var(--j6-green)' : 'var(--j6-blue)'">第 {{ o.key + 1 }} 种结果</text>
        <text :x="o.x + 110" :y="o.y + 62" text-anchor="middle" font-size="14" class="lab-text">{{ o.text }}</text>
      </g>
      <text x="320" y="296" text-anchor="middle" font-size="12" class="lab-faint">共 4 种等可能结果；当前事件：{{ currentCase.label }}（{{ fmtNum(currentCase.prob, 2) }}）</text>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="用频率估计概率动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <line x1="50" y1="260" x2="570" y2="260" class="lab-axis" />
      <line x1="50" y1="30" x2="50" y2="260" class="lab-axis" />
      <line x1="50" y1="150" x2="570" y2="150" class="lab-guide" stroke-dasharray="5 5" stroke="var(--j6-amber)" />
      <text x="578" y="154" font-size="11" fill="var(--j6-amber)">0.5</text>
      <polyline :points="freqPoints" fill="none" stroke="var(--j6-muted)" stroke-width="1.6" stroke-dasharray="3 4" />
      <polyline :points="activeFreqPoints" fill="none" stroke="var(--j6-purple)" stroke-width="2.6" stroke-linejoin="round" />
      <circle :cx="50 + (effN / 1000) * 500" :cy="260 - ((currentFreq - 0.05) / 0.9) * 220" r="6" class="lab-point-amber" />
      <text x="56" y="48" font-size="12" class="lab-faint">频率折线图：随着试验次数增加，频率在 0.5 附近摆动并趋于稳定</text>
      <text x="300" y="288" text-anchor="middle" font-size="12" fill="var(--j6-amber)">n = {{ fmtNum(effN, 0) }}，正面频率 = {{ fmtNum(currentFreq, 3) }}</text>
    </svg>

    <div class="sliders">
      <template v-if="tab === 'event'">
        <label><span>红球数 = {{ fmtNum(effRed, 0) }}</span><input v-model.number="red" type="range" min="1" max="8" step="1" /></label>
        <label><span>白球数 = {{ fmtNum(effWhite, 0) }}</span><input v-model.number="white" type="range" min="1" max="8" step="1" /></label>
      </template>
      <label v-if="tab === 'concept'"><span>红色扇形份数 = {{ Math.round(effRedSectors) }}</span><input v-model.number="redSectors" type="range" min="1" max="11" step="1" /></label>
      <label v-if="tab === 'list'"><span>目标事件编号 = {{ effCaseIdx }}（{{ currentCase.label }}）</span><input v-model.number="caseIdx" type="range" min="1" max="4" step="1" /></label>
      <label v-if="tab === 'frequency'"><span>试验次数 n = {{ fmtNum(effN, 0) }}</span><input v-model.number="expN" type="range" min="10" max="1000" step="10" /></label>
    </div>
    <div class="readout">
      <span v-if="tab === 'event'">P(红球) = {{ fmtNum(pRed, 3) }} · P(白球) = {{ fmtNum(1 - pRed, 3) }}</span>
      <span v-if="tab === 'concept'">P(红色) = {{ fmtNum(Math.round(effRedSectors) / sectorCount, 3) }}</span>
      <span v-if="tab === 'list'">{{ currentCase.label }}：{{ currentCase.good.length }}/4 = {{ fmtNum(currentCase.prob, 2) }}</span>
      <span v-if="tab === 'frequency'">频率 = {{ fmtNum(currentFreq, 3) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
