<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'notation' | 'graph' | 'apply'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '变量与函数' },
  { value: 'notation', label: '函数的表示' },
  { value: 'graph', label: '函数的图象' },
  { value: 'apply', label: '函数图象应用' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '函数实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(1)
const x = computed(() => {
  const raw = Math.round(param.value)
  if (!playing.value) return Math.max(-4, Math.min(4, raw))
  return Math.max(-4, Math.min(4, -4 + Math.round(8 * pingPong(t.value))))
})
const y = computed(() => (tab.value === 'graph' ? x.value * x.value - 4 : 2 * x.value + 1))
const mapX = (v: number) => 320 + v * 46
const mapY = (v: number) => 118 - v * 15
const curve = computed(() => {
  // 只保留落在坐标系可视范围内的点，超出部分直接截断，避免在顶部出现多余的水平线
  const segments: string[] = []
  let current: string[] = []
  for (let i = 0; i <= 120; i++) {
    const xv = -4 + (8 * i) / 120
    const yv = tab.value === 'graph' ? xv * xv - 4 : 2 * xv + 1
    if (yv >= -7 && yv <= 7) {
      current.push(`${mapX(xv)},${mapY(yv)}`)
    } else if (current.length) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
    }
  }
  if (current.length > 1) segments.push(current.join(' '))
  return segments
})
const table = computed(() => [-4, -2, 0, 2, 4].map((v) => ({ x: v, y: tab.value === 'graph' ? v * v - 4 : 2 * v + 1 })))
const formula = computed(() => {
  if (tab.value === 'graph') return '函数 y = x² − 4 的图象：列表 → 描点 → 连线，x 每取一个值只有唯一 y 对应'
  if (tab.value === 'notation') return 'y = 2x + 1，当 x = ' + x.value + ' 时，y = ' + y.value
  if (tab.value === 'apply') return '路程 s = 60t（0 ≤ t ≤ 5）：t = ' + Math.abs(x.value) + ' 时，s = ' + 60 * Math.abs(x.value) + ' km'
  return '在一个变化过程中，对于 x 的每一个确定值，y 都有唯一确定的值与之对应'
})
const notes = computed(() => {
  if (tab.value === 'graph') return '画函数图象三步：列表、描点、连线；判断一个点是否在图象上，把坐标代入解析式检验。'
  if (tab.value === 'notation') return '函数的表示方法有解析式法、列表法和图象法；解析式中自变量的取值要使式子有意义。'
  if (tab.value === 'apply') return '从图象读取信息：横轴看自变量，纵轴看函数值，注意实际问题的取值范围。'
  return '函数概念的核心是“唯一对应”：一个 x 只能对应一个 y，但不同的 x 可以对应同一个 y。'
})
</script>

<template>
  <div class="player jm4-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">输入一个 x，观察唯一的 y 如何随之变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="函数动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <line x1="320" y1="22" x2="320" y2="214" stroke="var(--j4-border)" stroke-width="1.5" />
      <line x1="96" y1="118" x2="544" y2="118" stroke="var(--j4-border)" stroke-width="1.5" />
      <text x="548" y="114" font-size="12" class="lab-faint">x</text>
      <text x="326" y="30" font-size="12" class="lab-faint">y</text>
      <g v-for="g in [-3, -2, -1, 1, 2, 3]" :key="'gx' + g">
        <line :x1="mapX(g)" y1="24" :x2="mapX(g)" y2="212" stroke="var(--j4-border)" stroke-width="0.5" opacity="0.45" />
        <text :x="mapX(g)" y="226" text-anchor="middle" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <polyline v-for="(seg, i) in curve" :key="'curve' + i" :points="seg" fill="none" stroke="var(--j4-purple)" stroke-width="2.5" />
      <line :x1="mapX(x)" y1="118" :x2="mapX(x)" :y2="mapY(Math.max(-7, Math.min(7, y)))" stroke="var(--j4-amber)" stroke-dasharray="4 4" />
      <circle :cx="mapX(x)" :cy="mapY(Math.max(-7, Math.min(7, y)))" r="6" fill="var(--j4-amber)" />
      <rect x="44" y="36" width="150" height="64" rx="10" class="lab-area-amber" />
      <text x="118" y="62" text-anchor="middle" font-size="15" fill="var(--j4-amber)">x = {{ x }}</text>
      <text x="118" y="88" text-anchor="middle" font-size="15" fill="var(--j4-green)">y = {{ y }}</text>
      <rect x="464" y="146" width="138" height="72" rx="10" class="lab-area-green" />
      <text x="533" y="170" text-anchor="middle" font-size="12" fill="var(--j4-green)">对应表</text>
      <text x="533" y="190" text-anchor="middle" font-size="10" fill="var(--j4-green)">{{ table.map((r) => r.x + '→' + r.y).join('  ') }}</text>
      <text x="533" y="208" text-anchor="middle" font-size="10" class="lab-faint">每个 x 只有一个 y</text>
      <text x="34" y="246" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>自变量 x = {{ x }}</span><input v-model.number="param" type="range" min="-4" max="4" step="1" /></label>
    </div>
    <div class="readout">
      <span>x = {{ x }}</span>
      <span>y = {{ y }}</span>
      <span>{{ tab === 'graph' ? 'y = x² − 4' : 'y = 2x + 1' }}</span>
      <span>最新对应值 ({{ x }}, {{ tab === 'graph' ? x * x - 4 : 2 * x + 1 }})</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
