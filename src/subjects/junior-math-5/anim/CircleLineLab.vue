<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'line' | 'tangent' | 'incircle' | 'polygon'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'line', label: '直线与圆的位置关系' },
  { value: 'tangent', label: '圆的切线' },
  { value: 'incircle', label: '三角形的内切圆' },
  { value: 'polygon', label: '正多边形与圆' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'line')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '直线与圆实验室')

const radius = ref(6)
const dist = ref(4)
const tangentAngle = ref(35)
const polygonN = ref(6)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5800, (p) => { t.value = p })

const r = computed(() => Number(radius.value))
const effDist = computed(() => {
  if (playing.value && tab.value === 'line') return Math.max(0, 10 * t.value)
  return Math.max(0, Number(dist.value))
})
const relation = computed(() => {
  if (effDist.value < r.value - 1e-6) return { key: 'intersect', text: '相交（两个公共点，d < r）' }
  if (Math.abs(effDist.value - r.value) <= 1e-6) return { key: 'tangent', text: '相切（一个公共点，d = r）' }
  return { key: 'separate', text: '相离（没有公共点，d > r）' }
})

const cx = 220
const cy = 150
const Rpx = 96
const distPx = computed(() => Math.max(0, Math.min(170, (effDist.value / Math.max(1, r.value)) * Rpx)))
const chordHalf = computed(() => {
  if (effDist.value >= r.value) return 0
  return Math.sqrt(Math.max(0, Rpx * Rpx - distPx.value * distPx.value))
})

/* 切线：点 P 在圆外，OP 与切线夹角、切线长 */
const pDist = 10
const OPpx = computed(() => (pDist / r.value) * Rpx)
const tangentLen = computed(() => Math.sqrt(Math.max(0, pDist * pDist - r.value * r.value)))
const tangAngle = computed(() => {
  const base = Math.asin(Math.min(1, r.value / pDist))
  return base
})
const pPoint = computed(() => ({ x: cx + OPpx.value, y: cy }))
const tPointA = computed(() => {
  const a = Math.PI - tangAngle.value
  return { x: cx + Rpx * Math.cos(a), y: cy - Rpx * Math.sin(a) }
})
const tPointB = computed(() => {
  const a = Math.PI + tangAngle.value
  return { x: cx + Rpx * Math.cos(a), y: cy - Rpx * Math.sin(a) }
})

/* 内切圆：直角三角形 a=3,b=4,c=5 等比例展示或一般三角形 */
const tri = { A: { x: 180, y: 238 }, B: { x: 180, y: 78 }, C: { x: 408, y: 238 } }
const inR = 42
const inCenter = { x: tri.A.x + inR, y: tri.A.y - inR }

/* 正多边形 */
const n = computed(() => Math.max(3, Math.min(8, Math.round(Number(polygonN.value)))))
const polyR = computed(() => Rpx)
const centerAngle = computed(() => 360 / n.value)
const polyPts = computed(() =>
  Array.from({ length: n.value }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n.value
    return { x: cx + polyR.value * Math.cos(a), y: cy + polyR.value * Math.sin(a) }
  })
)
const polySide = computed(() => 2 * radius.value * Math.sin(Math.PI / n.value))
const apothem = computed(() => radius.value * Math.cos(Math.PI / n.value))
const polyStr = computed(() => polyPts.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '))

const formula = computed(() => {
  if (tab.value === 'line') return `圆心 O 到直线 l 的距离 d = ${fmtNum(effDist.value)}，半径 r = ${fmtNum(r.value)}：${relation.value.text}`
  if (tab.value === 'tangent') return `从圆外一点 P 引两条切线 PA、PB，则 PA = PB = ${fmtNum(tangentLen.value)}；OP 平分 ∠APB，OA ⊥ PA，OB ⊥ PB`
  if (tab.value === 'incircle') return '三角形内切圆圆心（内心）是三条角平分线的交点，到三边距离相等；S = ½r(a + b + c)，直角三角形 r = (a + b − c)/2'
  return `正 ${n.value} 边形的中心角 = 360°/${n.value} = ${fmtNum(centerAngle.value, 1)}°；半径 R = ${fmtNum(radius.value)}，边长 a = ${fmtNum(polySide.value)}，边心距 r = ${fmtNum(apothem.value)}`
})
const notes = computed(() => {
  if (tab.value === 'line') return '判断直线与圆的位置关系，关键是比较圆心到直线的距离 d 与半径 r：d < r 相交，d = r 相切，d > r 相离。'
  if (tab.value === 'tangent') return '切线判定：经过半径外端并且垂直于这条半径的直线是圆的切线；有交点时“连半径证垂直”，无交点时“作垂直证 d = r”。'
  if (tab.value === 'incircle') return '切线的性质：圆的切线垂直于过切点的半径；切线长定理常用来证明线段相等或角相等，注意区分外心与内心。'
  return '正多边形常分割成等腰三角形，再用直角三角形计算：R² = r² + (a/2)²，中心角 = 360°/n。'
})
watch(tab, () => {
  stop()
  t.value = 0
  if (tab.value === 'line') dist.value = 4
})
function resetAll() {
  resetLoop()
  radius.value = 6
  dist.value = 4
  tangentAngle.value = 35
  polygonN.value = 6
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动 d、r 或边数，观察位置关系与计算公式</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="直线与圆动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />

      <template v-if="tab === 'line'">
        <circle :cx="cx" :cy="cy" :r="Rpx" class="lab-circle" />
        <line :x1="40" :y1="cy - distPx" :x2="580" :y2="cy - distPx" stroke="var(--j5-blue)" stroke-width="2.5" />
        <line :x1="cx" :y1="cy" :x2="cx" :y2="cy - distPx" class="lab-guide" stroke="var(--j5-amber)" stroke-dasharray="4 4" />
        <line :x1="cx" :y1="cy" :x2="cx + Rpx" :y2="cy" class="lab-guide" stroke="var(--j5-green)" />
        <rect :x="cx" :y="cy - distPx" width="8" height="8" fill="none" stroke="var(--j5-amber)" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <g v-if="relation.key === 'intersect'">
          <circle :cx="cx - chordHalf" :cy="cy - distPx" r="5" class="lab-point-green" />
          <circle :cx="cx + chordHalf" :cy="cy - distPx" r="5" class="lab-point-green" />
        </g>
        <circle v-if="relation.key === 'tangent'" :cx="cx" :cy="cy - distPx" r="5" class="lab-point-green" />
        <text :x="cx + 8" :y="cy + 18" font-size="11" fill="var(--j5-amber)">O</text>
        <text :x="cx - 26" :y="cy - distPx / 2" font-size="11" fill="var(--j5-amber)">d={{ fmtNum(effDist) }}</text>
        <text :x="cx + Rpx / 2" :y="cy + 16" font-size="11" fill="var(--j5-green)">r={{ fmtNum(r) }}</text>
        <text x="410" y="60" text-anchor="middle" font-size="13" :fill="relation.key === 'intersect' ? 'var(--j5-green)' : relation.key === 'tangent' ? 'var(--j5-amber)' : 'var(--j5-red)'">
          {{ relation.text }}
        </text>
        <text x="410" y="90" text-anchor="middle" font-size="11" class="lab-faint">公共点个数：{{ relation.key === 'intersect' ? 2 : relation.key === 'tangent' ? 1 : 0 }}</text>
      </template>

      <template v-else-if="tab === 'tangent'">
        <circle :cx="cx" :cy="cy" :r="Rpx" class="lab-circle" />
        <line :x1="pPoint.x" :y1="pPoint.y" :x2="tPointA.x" :y2="tPointA.y" stroke="var(--j5-blue)" stroke-width="2.5" />
        <line :x1="pPoint.x" :y1="pPoint.y" :x2="tPointB.x" :y2="tPointB.y" stroke="var(--j5-blue)" stroke-width="2.5" />
        <line :x1="cx" :y1="cy" :x2="tPointA.x" :y2="tPointA.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="cx" :y1="cy" :x2="tPointB.x" :y2="tPointB.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="cx" :y1="cy" :x2="pPoint.x" :y2="pPoint.y" class="lab-guide" stroke="var(--j5-green)" stroke-dasharray="4 4" />
        <rect :x="tPointA.x - 8" :y="tPointA.y" width="8" height="8" fill="none" stroke="var(--j5-amber)" />
        <circle :cx="tPointA.x" :cy="tPointA.y" r="5" class="lab-point" />
        <circle :cx="tPointB.x" :cy="tPointB.y" r="5" class="lab-point" />
        <circle :cx="pPoint.x" :cy="pPoint.y" r="5" class="lab-point-green" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text :x="tPointA.x - 10" :y="tPointA.y - 8" font-size="11" fill="var(--j5-blue)">A</text>
        <text :x="tPointB.x - 10" :y="tPointB.y + 18" font-size="11" fill="var(--j5-blue)">B</text>
        <text :x="pPoint.x + 8" :y="pPoint.y + 4" font-size="11" fill="var(--j5-green)">P</text>
        <text x="430" y="42" text-anchor="middle" font-size="12" fill="var(--j5-amber)">PA = PB = {{ fmtNum(tangentLen) }}</text>
        <text x="430" y="66" text-anchor="middle" font-size="11" class="lab-faint">OA ⊥ PA，OB ⊥ PB</text>
        <text x="430" y="90" text-anchor="middle" font-size="11" class="lab-faint">OP 平分 ∠APB 与 ∠AOB</text>
      </template>

      <template v-else-if="tab === 'incircle'">
        <polygon :points="`${tri.A.x},${tri.A.y} ${tri.B.x},${tri.B.y} ${tri.C.x},${tri.C.y}`" class="lab-shape-blue" />
        <circle :cx="inCenter.x" :cy="inCenter.y" :r="inR" fill="none" stroke="var(--j5-amber)" stroke-width="2" />
        <line :x1="tri.B.x" :y1="tri.B.y" :x2="tri.C.x" :y2="tri.C.y" class="lab-guide" />
        <line :x1="tri.A.x" :y1="tri.A.y" :x2="tri.B.x" :y2="tri.B.y" class="lab-guide" />
        <line :x1="tri.A.x" :y1="tri.A.y" :x2="tri.C.x" :y2="tri.C.y" class="lab-guide" />
        <line :x1="inCenter.x - inR" :y1="inCenter.y" :x2="inCenter.x" :y2="inCenter.y" class="lab-guide" stroke="var(--j5-green)" stroke-dasharray="3 3" />
        <circle :cx="inCenter.x" :cy="inCenter.y" r="5" class="lab-point-amber" />
        <text :x="inCenter.x + 8" :y="inCenter.y + 18" font-size="11" fill="var(--j5-amber)">内心 I</text>
        <text x="392" y="64" text-anchor="middle" font-size="12" fill="var(--j5-amber)">到三边距离相等，均为 r</text>
        <text x="392" y="92" text-anchor="middle" font-size="11" class="lab-faint">S = ½r(a + b + c)</text>
        <text x="392" y="118" text-anchor="middle" font-size="11" class="lab-faint">直角三角形：r = (a + b − c)/2</text>
      </template>

      <template v-else>
        <circle :cx="cx" :cy="cy" :r="polyR" class="lab-circle" />
        <polygon :points="polyStr" class="lab-shape-blue" />
        <line :x1="cx" :y1="cy" :x2="polyPts[0].x" :y2="polyPts[0].y" class="lab-guide" stroke="var(--j5-green)" />
        <line :x1="cx" :y1="cy" :x2="polyPts[1].x" :y2="polyPts[1].y" class="lab-guide" stroke="var(--j5-green)" />
        <line :x1="cx" :y1="cy" :x2="(polyPts[0].x + polyPts[1].x) / 2" :y2="(polyPts[0].y + polyPts[1].y) / 2" class="lab-guide" stroke="var(--j5-amber)" stroke-dasharray="4 4" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text x="400" y="52" text-anchor="middle" font-size="12" fill="var(--j5-amber)">中心角 = {{ fmtNum(centerAngle, 1) }}°</text>
        <text x="400" y="76" text-anchor="middle" font-size="11" class="lab-faint">半径 R = {{ fmtNum(radius) }}</text>
        <text x="400" y="100" text-anchor="middle" font-size="11" class="lab-faint">边长 a = {{ fmtNum(polySide) }}</text>
        <text x="400" y="124" text-anchor="middle" font-size="11" class="lab-faint">边心距 r = {{ fmtNum(apothem) }}</text>
      </template>
    </svg>

    <div class="sliders">
      <template v-if="tab === 'line'">
        <label><span>半径 r = {{ radius }}</span><input v-model.number="radius" type="range" min="3" max="10" step="1" /></label>
        <label><span>圆心到直线距离 d = {{ fmtNum(effDist) }}</span><input v-model.number="dist" type="range" min="0" max="12" step="1" /></label>
      </template>
      <template v-if="tab === 'tangent'">
        <label><span>半径 r = {{ radius }}</span><input v-model.number="radius" type="range" min="3" max="8" step="1" /></label>
      </template>
      <template v-if="tab === 'incircle'">
        <label><span>内切圆半径 r = {{ radius }}</span><input v-model.number="radius" type="range" min="3" max="8" step="1" /></label>
      </template>
      <template v-if="tab === 'polygon'">
        <label><span>正多边形边数 n = {{ polygonN }}</span><input v-model.number="polygonN" type="range" min="3" max="8" step="1" /></label>
        <label><span>外接圆半径 R = {{ radius }}</span><input v-model.number="radius" type="range" min="3" max="10" step="1" /></label>
      </template>
    </div>
    <div class="readout">
      <span v-if="tab === 'line'">d {{ effDist < r ? '<' : effDist === r ? '=' : '>' }} r → {{ relation.key === 'intersect' ? '相交' : relation.key === 'tangent' ? '相切' : '相离' }}</span>
      <span v-if="tab === 'tangent'">切线长 PA = PB = {{ fmtNum(tangentLen) }}</span>
      <span v-if="tab === 'incircle'">内心到三边距离相等</span>
      <span v-if="tab === 'polygon'">R² = r² + (a/2)²</span>
      <span v-if="tab === 'polygon'">中心角 = 360°/n</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
