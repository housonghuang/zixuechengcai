<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'graph' | 'determine' | 'equation' | 'apply' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '一次函数的概念' },
  { value: 'graph', label: '图象与性质' },
  { value: 'determine', label: '待定系数法' },
  { value: 'equation', label: '与方程不等式' },
  { value: 'apply', label: '实际应用' },
  { value: 'topic', label: '方案选择综合' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '一次函数实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(2)
const k = computed(() => {
  const raw = Math.round(param.value)
  const s = !playing.value ? raw : -3 + Math.round(6 * pingPong(t.value))
  return s === 0 ? 1 : s
})
const b = 2
const geo = computed(() => {
  const kk = k.value
  const mapX = (v: number) => 310 + v * 46
  const mapY = (v: number) => 118 - v * 18
  return {
    k: kk, b,
    x1: mapX(-4), y1: mapY(Math.max(-6, Math.min(6, kk * -4 + b))),
    x2: mapX(4), y2: mapY(Math.max(-6, Math.min(6, kk * 4 + b))),
    interceptY: mapY(b),
    zero: -b / kk,
    rising: kk > 0,
    p1: { x: mapX(1), y: mapY(kk + b) }
  }
})
const formula = computed(() => {
  if (tab.value === 'concept') return `y = ${geo.value.k}x + ${b}（k ≠ 0，b 为常数），是一次函数`
  if (tab.value === 'graph') return `k = ${geo.value.k}：${geo.value.rising ? 'k > 0 时 y 随 x 增大而增大' : 'k < 0 时 y 随 x 增大而减小'}，直线经过 (0, ${b})`
  if (tab.value === 'determine') return `已知直线过 (0, ${b}) 和 (1, ${geo.value.k + b})，用待定系数法得 y = ${geo.value.k}x + ${b}`
  if (tab.value === 'equation') return `kx + b = 0 的解即直线与 x 轴交点的横坐标：x = ${fmt(geo.value.zero)}`
  if (tab.value === 'apply') return `出租车计费 y = ${Math.abs(geo.value.k)}x + ${b}（元），x 为超出起步里程的千米数`
  return `方案 A：y = ${Math.abs(geo.value.k)}x + ${b}；比较两条直线交点，选择费用较低的方案`
})
const notes = computed(() => {
  if (tab.value === 'graph') return '一次函数 y = kx + b：k > 0 时图象从左向右上升，k < 0 时下降；b 决定与 y 轴交点。'
  if (tab.value === 'determine') return '待定系数法：设解析式 → 代入已知点 → 解方程组求 k、b → 回代写出解析式。'
  if (tab.value === 'equation') return '一次函数与一元一次方程、一元一次不等式可以互相转化，图象交点与解集对应。'
  if (tab.value === 'apply' || tab.value === 'topic') return '实际问题要关注自变量取值范围；方案选择通过比较函数值或图象高低确定。'
  return '形如 y = kx + b（k、b 是常数，k ≠ 0）的函数叫一次函数；当 b = 0 时是正比例函数。'
})
function fmt(n: number, d = 2) {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
</script>

<template>
  <div class="player jm4-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动斜率 k，观察直线方向、交点与函数值的变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="一次函数动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <line x1="310" y1="22" x2="310" y2="214" stroke="var(--j4-border)" stroke-width="1.5" />
      <line x1="92" y1="118" x2="526" y2="118" stroke="var(--j4-border)" stroke-width="1.5" />
      <text x="530" y="114" font-size="12" class="lab-faint">x</text>
      <text x="316" y="30" font-size="12" class="lab-faint">y</text>
      <g v-for="g in [-3, -2, -1, 1, 2, 3]" :key="'lx' + g">
        <line :x1="310 + g * 46" y1="24" :x2="310 + g * 46" y2="212" stroke="var(--j4-border)" stroke-width="0.5" opacity="0.45" />
        <text :x="310 + g * 46" y="226" text-anchor="middle" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <line :x1="geo.x1" :y1="geo.y1" :x2="geo.x2" :y2="geo.y2" stroke="var(--j4-purple)" stroke-width="3" />
      <circle cx="310" :cy="geo.interceptY" r="5" fill="var(--j4-amber)" />
      <circle :cx="geo.p1.x" :cy="geo.p1.y" :r="5 + (playing ? 2 * Math.abs(Math.sin(t * Math.PI * 2)) : 0)" fill="var(--j4-green)" />
      <rect x="540" y="48" width="68" height="120" rx="10" class="lab-area-amber" />
      <text x="574" y="72" text-anchor="middle" font-size="12" fill="var(--j4-amber)">y =</text>
      <text x="574" y="96" text-anchor="middle" font-size="12" fill="var(--j4-amber)">{{ geo.k }}x</text>
      <text x="574" y="120" text-anchor="middle" font-size="12" fill="var(--j4-green)">+ {{ b }}</text>
      <text x="574" y="150" text-anchor="middle" font-size="10" class="lab-faint">{{ geo.rising ? '上升' : '下降' }}</text>
      <text x="34" y="246" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>斜率 k = {{ geo.k }}</span><input v-model.number="param" type="range" min="-3" max="3" step="1" /></label>
    </div>
    <div class="readout">
      <span>y = {{ geo.k }}x + {{ b }}</span>
      <span>{{ geo.rising ? 'y 随 x 增大而增大' : 'y 随 x 增大而减小' }}</span>
      <span>与 y 轴交于 (0, {{ b }})</span>
      <span>与 x 轴交点 x ≈ {{ fmt(geo.zero) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
