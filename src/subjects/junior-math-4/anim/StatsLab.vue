<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'average' | 'median' | 'variance' | 'quartile' | 'group' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'average', label: '平均数与加权平均数' },
  { value: 'median', label: '中位数与众数' },
  { value: 'variance', label: '方差与稳定性' },
  { value: 'quartile', label: '四分位数与箱线图' },
  { value: 'group', label: '数据分组与频数' },
  { value: 'topic', label: '数据分析综合' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'average')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '数据的分析实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(6)
const max = computed(() => {
  const raw = Math.round(param.value)
  if (!playing.value) return Math.max(2, Math.min(9, raw))
  return Math.max(2, Math.min(9, 2 + Math.round(7 * pingPong(t.value))))
})
const data = computed(() => [2, 4, 4, 6, Math.min(9, max.value)].sort((a, b) => a - b))
const stats = computed(() => {
  const d = data.value
  const sum = d.reduce((a, b) => a + b, 0)
  const mean = sum / d.length
  const median = d[Math.floor(d.length / 2)]
  const variance = d.reduce((a, b) => a + (b - mean) ** 2, 0) / d.length
  const freq = new Map<number, number>()
  for (const v of d) freq.set(v, (freq.get(v) ?? 0) + 1)
  let mode = d[0]
  let best = 0
  for (const [v, c] of freq) if (c > best) { best = c; mode = v }
  return { d, sum, mean, median, variance, q1: d[1], q3: d[3], mode, best }
})
const sliderLabel = computed(() => `最大值 = ${max.value}`)
const formula = computed(() => {
  if (tab.value === 'median') return `数据：${stats.value.d.join('，')}；中位数 = ${stats.value.median}，众数 = ${stats.value.mode}`
  if (tab.value === 'variance') return `s² = [(x₁−x̄)² + … + (x₅−x̄)²] ÷ 5 = ${fmt(stats.value.variance)}，方差越小越稳定`
  if (tab.value === 'quartile') return `Q1 = ${stats.value.q1}，中位数 = ${stats.value.median}，Q3 = ${stats.value.q3}；箱线图展示数据分布`
  if (tab.value === 'group') return `将数据分组整理成频数分布表，各组频数之和等于数据总数 5`
  if (tab.value === 'topic') return `平均数 x̄ = ${fmt(stats.value.mean)}，中位数 = ${stats.value.median}，方差 s² = ${fmt(stats.value.variance)}`
  return `平均数 x̄ = (${stats.value.d.join(' + ')}) ÷ 5 = ${fmt(stats.value.mean)}`
})
const notes = computed(() => {
  if (tab.value === 'median') return '中位数先把数据从小到大排列，取中间位置；众数是出现次数最多的数据，可能不唯一。'
  if (tab.value === 'variance') return '方差衡量一组数据的波动大小，方差越小数据越稳定；比较稳定性先看平均数是否接近。'
  if (tab.value === 'quartile' || tab.value === 'group') return '四分位数与箱线图、频数分布都能更细致地描述数据的分布特征。'
  return '加权平均数中权反映各数据的重要程度；极端值对平均数影响较大，对中位数影响较小。'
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
      <span class="sub">改变一个数据，观察平均数、中位数、众数和方差如何变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="数据分析动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <line x1="48" y1="200" x2="600" y2="200" stroke="var(--j4-border)" stroke-width="1.5" />
      <g v-for="(v, i) in stats.d" :key="i">
        <rect :x="58 + i * 66" :y="200 - v * 15" width="40" :height="v * 15" rx="5" class="lab-area" stroke="var(--j4-blue)" stroke-width="1.5" />
        <text :x="78 + i * 66" :y="192 - v * 15" text-anchor="middle" font-size="12" fill="var(--j4-blue)">{{ v }}</text>
        <text :x="78 + i * 66" y="220" text-anchor="middle" font-size="10" class="lab-faint">第{{ i + 1 }}个</text>
      </g>
      <line :x1="58 + 0" :y1="200 - stats.mean * 15" :x2="58 + 4 * 66 + 40" :y2="200 - stats.mean * 15" stroke="var(--j4-green)" stroke-width="2" stroke-dasharray="6 4" />
      <text x="450" y="54" font-size="15" fill="var(--j4-green)">平均数 x̄ = {{ fmt(stats.mean) }}</text>
      <text x="450" y="84" font-size="15" fill="var(--j4-amber)">中位数 = {{ stats.median }}</text>
      <text x="450" y="114" font-size="15" fill="var(--j4-blue)">众数 = {{ stats.mode }}</text>
      <text x="450" y="144" font-size="15" fill="var(--j4-purple)">方差 s² = {{ fmt(stats.variance) }}</text>
      <text x="450" y="174" font-size="13" fill="var(--j4-red)">Q1 = {{ stats.q1 }}，Q3 = {{ stats.q3 }}</text>
      <rect v-if="tab === 'quartile' || tab === 'topic'" x="450" y="188" :width="130" height="18" rx="4" class="lab-area-amber" stroke="var(--j4-amber)" />
      <line v-if="tab === 'quartile' || tab === 'topic'" :x1="490" y1="184" :x2="490" y2="210" stroke="var(--j4-amber)" stroke-width="2" />
      <line v-if="tab === 'quartile' || tab === 'topic'" :x1="510" y1="184" :x2="510" y2="210" stroke="var(--j4-green)" stroke-width="2" />
      <line v-if="tab === 'quartile' || tab === 'topic'" :x1="550" y1="184" :x2="550" y2="210" stroke="var(--j4-amber)" stroke-width="2" />
      <circle :cx="78" :cy="200 - max * 15" r="5" fill="var(--j4-amber)" />
      <text x="34" y="246" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>{{ sliderLabel }}</span><input v-model.number="param" type="range" min="2" max="9" step="1" /></label>
    </div>
    <div class="readout">
      <span>数据：{{ stats.d.join('，') }}</span>
      <span>平均数 {{ fmt(stats.mean) }}</span>
      <span>中位数 {{ stats.median }}</span>
      <span>方差 {{ fmt(stats.variance) }}</span>
      <span>众数 {{ stats.mode }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
