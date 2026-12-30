<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'theorem' | 'proof' | 'converse' | 'apply' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'theorem', label: '勾股定理' },
  { value: 'proof', label: '面积法证明' },
  { value: 'converse', label: '勾股定理的逆定理' },
  { value: 'apply', label: '实际应用' },
  { value: 'topic', label: '最短路径与综合' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'theorem')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '勾股定理实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5000, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(3)
const a = computed(() => {
  const v = Math.round(param.value)
  if (!playing.value) return Math.max(3, Math.min(9, v))
  return Math.max(3, Math.min(9, 3 + Math.round(6 * pingPong(t.value))))
})
const geo = computed(() => {
  const aa = a.value
  const b = tab.value === 'converse' ? aa + 1 : 4
  const c = Math.hypot(aa, b)
  const scale = 132 / Math.max(aa, b)
  const A = aa * scale
  const B = b * scale
  const x0 = 70
  const y0 = 196
  return { aa, b, c, c2: c * c, x0, y0, A, B, top: y0 - A, sum: aa * aa + b * b, hyp2: aa * aa + b * b }
})
const formula = computed(() => {
  if (tab.value === 'converse') return `三边 a=${geo.value.aa}，b=${geo.value.b}，c²=${geo.value.hyp2}；a²+b²=${geo.value.sum}，判断是否为直角三角形`
  if (tab.value === 'proof') return `拼图面积法：c² = 4 × ½ab + (b − a)² = a² + b²`
  if (tab.value === 'apply') return `梯子靠墙：底端离墙 ${geo.value.b} m，梯顶高 ${geo.value.aa} m，梯长 = √(${geo.value.b}² + ${geo.value.aa}²) ≈ ${fmt(geo.value.c, 2)} m`
  if (tab.value === 'topic') return `两点间最短路径：把立体图展开成平面，构造直角三角形，斜边 = √(${geo.value.b}² + ${geo.value.aa}²) ≈ ${fmt(geo.value.c, 2)}`
  return `直角三角形两直角边 a=${geo.value.aa}，b=${geo.value.b}：a² + b² = ${geo.value.sum}，c = √${geo.value.sum} ≈ ${fmt(geo.value.c, 2)}`
})
const notes = computed(() => {
  if (tab.value === 'converse') return '如果三角形三边满足 a² + b² = c²，那么这个三角形是直角三角形，c 所对的角是直角。'
  if (tab.value === 'proof') return '面积法：同一个图形用两种方式表示面积，列出等式后化简得到勾股定理。'
  if (tab.value === 'apply') return '应用勾股定理先找直角，再确定斜边；没有直角时可作高构造直角三角形。'
  if (tab.value === 'topic') return '最短路径问题先把曲面或立体表面展开成平面，再用“两点之间线段最短”和勾股定理求解。'
  return '勾股定理：直角三角形两条直角边的平方和等于斜边的平方。'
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
      <span class="sub">拖动直角边，观察斜边与两个小正方形面积的关系</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="勾股定理动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <polygon :points="`${geo.x0},${geo.y0} ${geo.x0 + geo.B},${geo.y0} ${geo.x0},${geo.top}`" class="lab-area" stroke="var(--j4-blue)" stroke-width="2.5" />
      <rect :x="geo.x0" :y="geo.y0 - 14" width="14" height="14" fill="none" stroke="var(--j4-amber)" stroke-width="1.5" />
      <text :x="geo.x0 + geo.B / 2" :y="geo.y0 + 22" text-anchor="middle" font-size="14" fill="var(--j4-blue)">b = {{ geo.b }}</text>
      <text :x="geo.x0 - 12" :y="geo.y0 - geo.A / 2" text-anchor="end" font-size="14" fill="var(--j4-blue)">a = {{ geo.aa }}</text>
      <text :x="geo.x0 + geo.B / 2 + 22" :y="geo.y0 - geo.A / 2 - 10" font-size="14" fill="var(--j4-amber)">c ≈ {{ fmt(geo.c, 2) }}</text>
      <rect x="330" y="42" width="270" height="74" rx="10" class="lab-area-amber" />
      <text x="350" y="72" font-size="15" fill="var(--j4-amber)">a² = {{ geo.aa * geo.aa }}，b² = {{ geo.b * geo.b }}</text>
      <text x="350" y="100" font-size="15" fill="var(--j4-green)">a² + b² = {{ geo.sum }}，c² ≈ {{ fmt(geo.hyp2, 1) }}</text>
      <rect x="330" y="132" width="270" height="88" rx="10" class="lab-area-green" />
      <text x="350" y="162" font-size="14" fill="var(--j4-green)">斜边 c = √(a² + b²) ≈ {{ fmt(geo.c, 2) }}</text>
      <text x="350" y="190" font-size="13" class="lab-faint">直角边扩大，斜边随之变化</text>
      <circle :cx="geo.x0 + geo.B" :cy="geo.y0" r="6" fill="var(--j4-amber)" />
      <text x="34" y="246" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>直角边 a = {{ geo.aa }}（另一边固定为 {{ geo.b }}）</span><input v-model.number="param" type="range" min="3" max="9" step="1" /></label>
    </div>
    <div class="readout">
      <span>a² = {{ geo.aa * geo.aa }}</span>
      <span>b² = {{ geo.b * geo.b }}</span>
      <span>a² + b² = {{ geo.sum }}</span>
      <span>c ≈ {{ fmt(geo.c, 3) }}</span>
      <span>周长 ≈ {{ fmt(geo.aa + geo.b + geo.c, 2) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
