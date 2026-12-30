<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'property' | 'multiply' | 'add' | 'mixed'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '二次根式的概念' },
  { value: 'property', label: '二次根式的性质' },
  { value: 'multiply', label: '二次根式的乘除' },
  { value: 'add', label: '二次根式的加减' },
  { value: 'mixed', label: '混合运算与化简' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '二次根式实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(4800, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(6)
const shown = computed(() => {
  const base = Math.round(param.value)
  if (!playing.value) return Math.max(2, Math.min(12, base))
  return Math.max(2, Math.min(12, 2 + Math.round(10 * pingPong(t.value))))
})
const fmt = (n: number, d = 3) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const r = computed(() => {
  const a = shown.value
  const b = a % 4 === 0 ? 3 : 4
  return {
    a, b, ab: a * b, root: Math.sqrt(a), rootAb: Math.sqrt(a * b),
    cells: Array.from({ length: a }, (_, i) => i),
    a2: a * a
  }
})
const sliderLabel = computed(() => {
  if (tab.value === 'multiply') return `被开方数 a = ${r.value.a}`
  if (tab.value === 'concept') return `被开方数 n = ${r.value.a}`
  return `根式中的数 a = ${r.value.a}`
})
const formula = computed(() => {
  if (tab.value === 'concept') return `√${r.value.a} ≈ ${fmt(r.value.root)}，被开方数 ${r.value.a} ≥ 0 时才有意义`
  if (tab.value === 'property') return `(√${r.value.a})² = ${r.value.a}；√(${r.value.a}²) = ${r.value.a2} 的算术平方根 = ${r.value.a}`
  if (tab.value === 'multiply') return `√${r.value.a} · √${r.value.b} = √(${r.value.a} × ${r.value.b}) = √${r.value.ab} ≈ ${fmt(r.value.rootAb)}`
  if (tab.value === 'add') return `√${r.value.a} + 2√${r.value.a} = 3√${r.value.a} ≈ ${fmt(3 * r.value.root)}（合并同类二次根式）`
  return `(√${r.value.a} + 1)(√${r.value.a} − 1) = (${r.value.a}) − 1 = ${r.value.a - 1}`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '形如 √a（a ≥ 0）的式子叫二次根式；被开方数非负是根本条件。'
  if (tab.value === 'property') return '√(a²) = |a|，需先判断 a 的正负再化简； (√a)² = a 要求 a ≥ 0。'
  if (tab.value === 'multiply') return '二次根式相乘除，把被开方数相乘除，再化成最简二次根式。'
  if (tab.value === 'add') return '加减先化成最简二次根式，再合并被开方数相同的同类二次根式。'
  return '混合运算顺序与实数一致，乘法公式和运算律同样适用。'
})
</script>

<template>
  <div class="player jm4-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">看面积、化简根式：把二次根式的性质与运算“动”起来</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="二次根式动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <g v-for="i in r.cells" :key="i">
        <rect :x="38 + (i % 6) * 46" :y="48 + Math.floor(i / 6) * 46" width="36" height="36" rx="7" class="lab-area" stroke="var(--j4-blue)" stroke-width="1.5" />
      </g>
      <text x="370" y="72" font-size="22" fill="var(--j4-amber)">√{{ r.a }}</text>
      <text x="370" y="106" font-size="15" fill="var(--j4-green)">≈ {{ fmt(r.root) }}</text>
      <text x="370" y="140" font-size="14" fill="var(--j4-blue)">面积模型：{{ r.a }} 个单位正方形</text>
      <text x="370" y="170" font-size="13" class="lab-faint">正方形边长 = √{{ r.a }}</text>
      <line x1="38" y1="216" x2="600" y2="216" stroke="var(--j4-border)" />
      <circle :cx="38 + Math.min(5, r.a - 1) * 46 + 18" :cy="48 + Math.floor(Math.min(5, r.a - 1) / 6) * 46 + 18" :r="6" fill="var(--j4-amber)" />
      <text x="38" y="244" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>{{ sliderLabel }}</span><input v-model.number="param" type="range" min="2" max="12" step="1" /></label>
    </div>
    <div class="readout">
      <span>a = {{ r.a }}</span>
      <span>√a ≈ {{ fmt(r.root) }}</span>
      <span>a² = {{ r.a2 }}</span>
      <span>√(a·b) ≈ {{ fmt(r.rootAb) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
