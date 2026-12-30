<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'polygon' | 'parallelogram' | 'midsegment' | 'rectangle' | 'rhombus' | 'square' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'polygon', label: '多边形内角和' },
  { value: 'parallelogram', label: '平行四边形' },
  { value: 'midsegment', label: '三角形中位线' },
  { value: 'rectangle', label: '矩形' },
  { value: 'rhombus', label: '菱形' },
  { value: 'square', label: '正方形' },
  { value: 'topic', label: '特殊平行四边形综合' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab)) ? props.initialTab : (allowedTabs.value[0]?.value ?? 'polygon')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '四边形实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5000, (p) => { t.value = p })
watch(tab, () => { stop(); t.value = 0 })

const param = ref(5)
const val = computed(() => {
  const raw = Math.round(param.value)
  if (tab.value === 'polygon') return Math.max(3, Math.min(8, playing.value ? 3 + Math.round(5 * pingPong(t.value)) : raw))
  return Math.max(20, Math.min(120, playing.value ? 30 + Math.round(90 * pingPong(t.value)) : raw))
})
const sliderCfg = computed(() => tab.value === 'polygon'
  ? { min: 3, max: 8, step: 1, label: '边数 n' }
  : { min: 20, max: 120, step: 5, label: '夹角 / 顶角' })

const poly = computed(() => {
  const n = val.value
  const R = 74
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = (-90 + (360 / n) * i) * Math.PI / 180
    return { x: 168 + R * Math.cos(ang), y: 114 + R * Math.sin(ang) }
  })
  return { n, pts, inner: (n - 2) * 180, triangles: Math.max(1, n - 2) }
})
const shape = computed(() => {
  const ang = tab.value === 'polygon' ? 60 : val.value
  const isRect = tab.value === 'rectangle'
  const isSquare = tab.value === 'square'
  const isRhombus = tab.value === 'rhombus' || tab.value === 'topic' || isSquare
  const w = isSquare ? 112 : 126
  const h = isRect ? 92 : isSquare ? 112 : 78
  const skew = isRhombus ? 24 : 16
  const pts = [
    { x: 82, y: 180 },
    { x: 82 + w, y: 180 },
    { x: 82 + w + skew, y: 48 },
    { x: 82 + skew, y: 48 }
  ]
  return { ang, w, h, skew, pts, isRect, isSquare, isRhombus }
})
const mid = computed(() => {
  const d = Math.max(20, Math.min(100, val.value))
  const A = { x: 70, y: 70 }
  const B = { x: 330, y: 70 }
  const C = { x: 170 + d, y: 190 }
  return { A, B, C, mAB: { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }, mAC: { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }, d }
})
const formula = computed(() => {
  if (tab.value === 'polygon') return `${poly.value.n} 边形内角和 = (${poly.value.n} − 2) × 180° = ${poly.value.inner}°；外角和恒为 360°`
  if (tab.value === 'parallelogram') return '平行四边形：对边平行且相等，对角相等，对角线互相平分'
  if (tab.value === 'midsegment') return '三角形中位线平行于第三边，且等于第三边的一半：DE = ½BC'
  if (tab.value === 'rectangle') return '矩形：四个角都是直角，对角线相等且互相平分'
  if (tab.value === 'rhombus') return '菱形：四条边相等，对角线互相垂直平分，每条对角线平分一组对角'
  if (tab.value === 'square') return '正方形：既是矩形又是菱形，四边相等、四角为直角、对角线垂直相等'
  return '中点四边形：顺次连接任意四边形各边中点，得到平行四边形；再加对角线条件可判断矩形或菱形'
})
const notes = computed(() => {
  if (tab.value === 'polygon') return 'n 边形从一个顶点出发可分成 (n − 2) 个三角形，因此内角和为 (n − 2)·180°。'
  if (tab.value === 'midsegment') return '中位线定理常用来证明平行与倍分关系，注意区分中位线和中线。'
  if (tab.value === 'rectangle' || tab.value === 'rhombus' || tab.value === 'square') return '判定特殊平行四边形要分清“先证平行四边形，再补条件”的层次。'
  return '平行四边形是中心对称图形，对角线互相平分是许多证明的突破口。'
})
function fmtHalf(n: number) {
  return Number.isInteger(n / 2) ? String(n / 2) : `${n / 2}`
}
</script>

<template>
  <div class="player jm4-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动参数，观察边、角、对角线与中位线的变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>
    <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="四边形动态演示">
      <rect x="16" y="14" width="608" height="242" rx="14" class="lab-panel" />
      <template v-if="tab === 'polygon'">
        <polygon :points="poly.pts.map((q) => q.x + ',' + q.y).join(' ')" class="lab-area" stroke="var(--j4-blue)" stroke-width="2.5" />
        <line v-for="i in poly.n - 2" :key="i" x1="168" y1="114" :x2="poly.pts[i]?.x ?? 168" :y2="poly.pts[i]?.y ?? 114" stroke="var(--j4-amber)" stroke-width="1.2" />
        <circle v-for="(q, i) in poly.pts" :key="'p' + i" :cx="q.x" :cy="q.y" r="4" fill="var(--j4-green)" />
        <text x="360" y="80" font-size="18" fill="var(--j4-green)">{{ poly.n }} 边形</text>
        <text x="360" y="118" font-size="16" fill="var(--j4-blue)">内角和 = {{ poly.inner }}°</text>
        <text x="360" y="154" font-size="14" fill="var(--j4-amber)">可分成 {{ poly.triangles }} 个三角形</text>
        <text x="360" y="190" font-size="14" class="lab-faint">外角和恒为 360°</text>
      </template>
      <template v-else-if="tab === 'midsegment'">
        <polygon :points="`${mid.A.x},${mid.A.y} ${mid.B.x},${mid.B.y} ${mid.C.x},${mid.C.y}`" class="lab-area" stroke="var(--j4-blue)" stroke-width="2.5" />
        <line :x1="mid.mAB.x" :y1="mid.mAB.y" :x2="mid.mAC.x" :y2="mid.mAC.y" stroke="var(--j4-amber)" stroke-width="2.5" />
        <circle :cx="mid.mAB.x" :cy="mid.mAB.y" r="5" fill="var(--j4-amber)" />
        <circle :cx="mid.mAC.x" :cy="mid.mAC.y" r="5" fill="var(--j4-amber)" />
        <text :x="mid.A.x - 8" :y="mid.A.y - 8" font-size="13" fill="var(--j4-blue)">A</text>
        <text :x="mid.B.x + 8" :y="mid.B.y - 8" font-size="13" fill="var(--j4-blue)">B</text>
        <text :x="mid.C.x" :y="mid.C.y + 20" text-anchor="middle" font-size="13" fill="var(--j4-blue)">C</text>
        <text x="390" y="86" font-size="15" fill="var(--j4-green)">DE ∥ BC，DE = ½BC</text>
        <text x="390" y="122" font-size="14" fill="var(--j4-amber)">若 BC = {{ mid.d }}，则 DE = {{ fmtHalf(mid.d) }}</text>
        <text x="390" y="158" font-size="14" fill="var(--j4-blue)">△ADE 与 △ABC 周长比 1 : 2</text>
        <text x="390" y="192" font-size="13" class="lab-faint">中位线连接两边中点</text>
      </template>
      <template v-else>
        <polygon :points="shape.pts.map((q) => q.x + ',' + q.y).join(' ')" class="lab-area" stroke="var(--j4-blue)" stroke-width="2.5" />
        <line v-if="shape.isRhombus || tab === 'topic'" :x1="shape.pts[0].x" :y1="shape.pts[0].y" :x2="shape.pts[2].x" :y2="shape.pts[2].y" stroke="var(--j4-amber)" stroke-dasharray="6 5" />
        <line v-if="shape.isRhombus || tab === 'topic'" :x1="shape.pts[1].x" :y1="shape.pts[1].y" :x2="shape.pts[3].x" :y2="shape.pts[3].y" stroke="var(--j4-amber)" stroke-dasharray="6 5" />
        <line v-if="tab === 'parallelogram' || tab === 'rectangle' || tab === 'square'" :x1="shape.pts[0].x" :y1="shape.pts[0].y" :x2="shape.pts[2].x" :y2="shape.pts[2].y" stroke="var(--j4-green)" stroke-dasharray="5 5" />
        <rect v-if="shape.isRect || shape.isSquare" :x="shape.pts[0].x" :y="shape.pts[0].y - 13" width="13" height="13" fill="none" stroke="var(--j4-amber)" />
        <text x="390" y="82" font-size="16" fill="var(--j4-green)">{{ tab === 'topic' ? '中点四边形' : tab }}</text>
        <text x="390" y="118" font-size="14" fill="var(--j4-blue)">对边平行且相等</text>
        <text x="390" y="152" font-size="14" fill="var(--j4-amber)">对角线互相平分{{ shape.isRhombus || shape.isSquare ? ' / 垂直' : '' }}</text>
        <text x="390" y="186" font-size="13" class="lab-faint">当前夹角参数 = {{ shape.ang }}°</text>
      </template>
      <circle :cx="82" :cy="180" :r="5 + (playing ? 2 * Math.abs(Math.sin(t * Math.PI * 2)) : 0)" fill="var(--j4-amber)" />
      <text x="34" y="246" font-size="12" class="lab-faint">{{ notes }}</text>
    </svg>
    <div class="sliders">
      <label><span>{{ sliderCfg.label }} = {{ val }}</span><input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" /></label>
    </div>
    <div class="readout">
      <span>当前参数 = {{ val }}</span>
      <span v-if="tab === 'polygon'">内角和 {{ poly.inner }}°</span>
      <span v-else-if="tab === 'midsegment'">DE = ½BC</span>
      <span v-else>对角线互相平分</span>
      <span>外角和 360°</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
