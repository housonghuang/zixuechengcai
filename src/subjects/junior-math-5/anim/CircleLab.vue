<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'concept' | 'three' | 'chord' | 'central' | 'inscribed' | 'arc'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '圆的有关概念' },
  { value: 'three', label: '过三点的圆' },
  { value: 'chord', label: '垂直于弦的直径' },
  { value: 'central', label: '圆心角、弧、弦' },
  { value: 'inscribed', label: '圆周角' },
  { value: 'arc', label: '弧长和扇形面积' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '圆实验室')

const radius = ref(6)
const dist = ref(2)
const angle = ref(80)
const triAngle = ref(60)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(6200, (p) => { t.value = p })

const r = computed(() => Number(radius.value))
const d = computed(() => Math.min(r.value - 0.2, Math.max(0, Number(dist.value))))
const theta = computed(() => {
  if (tab.value === 'chord') return 120
  if (playing.value && (tab.value === 'central' || tab.value === 'inscribed' || tab.value === 'arc')) return 20 + 300 * t.value
  return Math.max(5, Math.min(330, Number(angle.value)))
})
const cx = 220
const cy = 155
const Rpx = 104
const th = computed(() => (theta.value * Math.PI) / 180)

function onCircle(angDeg: number, radPx = Rpx) {
  const a = (angDeg * Math.PI) / 180
  return { x: cx + radPx * Math.cos(a), y: cy - radPx * Math.sin(a) }
}

/* 弦相关：圆半径 r 对应像素 Rpx，弦心距 d 对应比例 */
const chordDistPx = computed(() => (d.value / r.value) * Rpx)
const chordHalfPx = computed(() => Math.sqrt(Math.max(0, Rpx * Rpx - chordDistPx.value ** 2)))
const chordA = computed(() => ({ x: cx - chordHalfPx.value, y: cy - chordDistPx.value }))
const chordB = computed(() => ({ x: cx + chordHalfPx.value, y: cy - chordDistPx.value }))
const chordLen = computed(() => 2 * Math.sqrt(Math.max(0, r.value * r.value - d.value * d.value)))

/* 圆心角 / 圆周角 */
const arcStart = computed(() => onCircle(0))
const arcEnd = computed(() => onCircle(theta.value))
const arcPath = computed(() => {
  const large = theta.value > 180 ? 1 : 0
  const end = arcEnd.value
  return `M ${cx + Rpx} ${cy} A ${Rpx} ${Rpx} 0 ${large} 0 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`
})
const sectorPath = computed(() => `M ${cx} ${cy} L ${cx + Rpx} ${cy} A ${Rpx} ${Rpx} 0 ${theta.value > 180 ? 1 : 0} 0 ${arcEnd.value.x.toFixed(1)} ${arcEnd.value.y.toFixed(1)} Z`)
const inscribedP = computed(() => onCircle(theta.value / 2 + 180))
const arcLength = computed(() => (theta.value * Math.PI * r.value) / 180)
const sectorArea = computed(() => (theta.value * Math.PI * r.value * r.value) / 360)

/* 过三点：由顶角大小决定外心位置 */
const tri = computed(() => {
  const apex = (Number(triAngle.value) * Math.PI) / 180
  const base = Math.PI - 2 * apex
  const a = 2 * Rpx * Math.sin(apex)
  const half = a / 2
  const h = Rpx * Math.cos(apex) * 1
  const A = { x: cx, y: cy - Rpx }
  const B = { x: cx - Rpx * Math.sin(2 * apex), y: cy - Rpx * Math.cos(2 * apex) }
  const C = { x: cx + Rpx * Math.sin(2 * apex), y: cy - Rpx * Math.cos(2 * apex) }
  void base
  void half
  void h
  return { A, B, C, apexDeg: Number(triAngle.value) }
})

const formula = computed(() => {
  if (tab.value === 'concept') return `⊙O 的半径 r = ${fmtNum(r.value)}：连接圆上任意两点的线段叫弦，经过圆心的弦是直径；圆上任意两点间的部分叫弧`
  if (tab.value === 'three') return `不在同一直线上的三点确定一个圆；△ABC 的外心是三条边垂直平分线的交点，到三个顶点距离相等（当前顶角 ∠A = ${triAngle.value}°）`
  if (tab.value === 'chord') return `半径 r = ${fmtNum(r.value)}，弦心距 d = ${fmtNum(d.value)}：弦长 = 2√(r² − d²) = ${fmtNum(chordLen.value)}；r² = d² + (弦长/2)²`
  if (tab.value === 'central') return `在同圆中，圆心角 ∠AOB = ${fmtNum(theta.value, 0)}°，它所对的弧 AB 的度数为 ${fmtNum(theta.value, 0)}°，所对的弦 AB 与圆心角一一对应`
  if (tab.value === 'inscribed') return `同弧所对的圆周角等于圆心角的一半：圆心角 ${fmtNum(theta.value, 0)}°，圆周角 ∠APB = ${fmtNum(theta.value / 2, 1)}°`
  return `半径 r = ${fmtNum(r.value)}，圆心角 n = ${fmtNum(theta.value, 0)}°：弧长 l = nπr/180 = ${fmtNum(arcLength.value)}，扇形面积 S = nπr²/360 = ${fmtNum(sectorArea.value)}`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '圆是轴对称图形，任何一条直径所在直线都是它的对称轴；圆也是中心对称图形，圆心是它的对称中心。'
  if (tab.value === 'three') return '锐角三角形的外心在三角形内部，直角三角形的外心在斜边中点，钝角三角形的外心在三角形外部。'
  if (tab.value === 'chord') return '垂径定理：垂直于弦的直径平分弦，并且平分弦所对的两条弧；常用辅助线是连半径、作弦心距，构造直角三角形。'
  if (tab.value === 'central') return '在同圆或等圆中，两个圆心角、两条弧、两条弦中有一组量相等，它们所对应的其余各组量也分别相等；前提是“在同圆或等圆中”。'
  if (tab.value === 'inscribed') return '同弧或等弧所对的圆周角相等；半圆（或直径）所对的圆周角是直角，90° 的圆周角所对的弦是直径；圆内接四边形对角互补。'
  return '弧长公式 l = nπr/180，扇形面积 S = nπr²/360 = ½lr；圆锥侧面展开图是扇形，扇形弧长等于底面圆周长 2πr，母线长是扇形半径。'
})
watch(tab, () => {
  stop()
  t.value = 0
  if (tab.value === 'chord') dist.value = 2
  if (tab.value === 'arc') angle.value = 120
  if (tab.value === 'inscribed') angle.value = 120
  if (tab.value === 'central') angle.value = 80
})
function resetAll() {
  resetLoop()
  radius.value = 6
  dist.value = 2
  angle.value = 80
  triAngle.value = 60
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动参数观察圆心角、圆周角、弦长与弧长关系</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="圆的动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <circle :cx="cx" :cy="cy" :r="Rpx" class="lab-circle" />

      <template v-if="tab === 'concept'">
        <line :x1="cx" :y1="cy" :x2="onCircle(30).x" :y2="onCircle(30).y" class="lab-guide" stroke="var(--j5-amber)" />
        <text :x="(cx + onCircle(30).x) / 2 + 6" :y="(cy + onCircle(30).y) / 2 - 6" font-size="11" fill="var(--j5-amber)">半径 r</text>
        <line :x1="onCircle(150).x" :y1="onCircle(150).y" :x2="onCircle(330).x" :y2="onCircle(330).y" stroke="var(--j5-blue)" stroke-width="2.5" />
        <text :x="onCircle(150).x - 8" :y="onCircle(150).y - 8" font-size="11" fill="var(--j5-blue)">A</text>
        <text :x="onCircle(330).x + 4" :y="onCircle(330).y + 14" font-size="11" fill="var(--j5-blue)">B</text>
        <text x="368" y="54" font-size="12" fill="var(--j5-blue)">弦 AB</text>
        <text :x="onCircle(210).x - 20" :y="onCircle(210).y - 8" font-size="11" fill="var(--j5-green)">弧 AB</text>
        <line :x1="onCircle(150).x" :y1="onCircle(150).y" :x2="onCircle(330).x" :y2="onCircle(330).y" class="lab-guide" stroke-dasharray="2 4" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text :x="cx - 6" :y="cy + 18" font-size="11" class="lab-faint">O</text>
      </template>

      <template v-else-if="tab === 'three'">
        <polygon :points="`${tri.A.x},${tri.A.y} ${tri.B.x},${tri.B.y} ${tri.C.x},${tri.C.y}`" class="lab-shape-blue" />
        <g class="lab-guide" stroke-dasharray="3 4">
          <line :x1="tri.B.x" :y1="tri.B.y" :x2="tri.C.x" :y2="tri.C.y" />
          <line :x1="tri.A.x" :y1="tri.A.y" :x2="cx" :y2="cy" />
        </g>
        <circle :cx="cx" :cy="cy" r="5" class="lab-point-amber" />
        <text :x="tri.A.x - 4" :y="tri.A.y - 8" font-size="11" fill="var(--j5-blue)">A</text>
        <text :x="tri.B.x - 14" :y="tri.B.y + 4" font-size="11" fill="var(--j5-blue)">B</text>
        <text :x="tri.C.x + 6" :y="tri.C.y + 4" font-size="11" fill="var(--j5-blue)">C</text>
        <text :x="cx + 8" :y="cy + 18" font-size="11" fill="var(--j5-amber)">外心 O</text>
        <rect x="380" y="40" width="212" height="86" rx="10" class="lab-area-amber" />
        <text x="486" y="64" text-anchor="middle" font-size="12" fill="var(--j5-amber)">∠A = {{ triAngle }}°，OA = OB = OC</text>
        <text x="486" y="88" text-anchor="middle" font-size="11" class="lab-faint">{{ triAngle < 90 ? '锐角三角形：外心在内部' : triAngle === 90 ? '直角三角形：外心在斜边中点' : '钝角三角形：外心在外部' }}</text>
        <text x="486" y="110" text-anchor="middle" font-size="11" class="lab-faint">外心是三边垂直平分线交点</text>
      </template>

      <template v-else-if="tab === 'chord'">
        <line :x1="chordA.x" :y1="chordA.y" :x2="chordB.x" :y2="chordB.y" stroke="var(--j5-blue)" stroke-width="3" />
        <line :x1="cx" :y1="cy" :x2="cx" :y2="chordA.y" class="lab-guide" stroke="var(--j5-amber)" stroke-dasharray="4 4" />
        <line :x1="cx" :y1="cy" :x2="chordA.x" :y2="chordA.y" class="lab-guide" stroke="var(--j5-green)" />
        <line :x1="cx" :y1="cy" :x2="chordB.x" :y2="chordB.y" class="lab-guide" stroke="var(--j5-green)" />
        <rect :x="cx - 7" :y="chordA.y" width="7" height="7" fill="none" stroke="var(--j5-green)" />
        <circle :cx="chordA.x" :cy="chordA.y" r="4" class="lab-point" />
        <circle :cx="chordB.x" :cy="chordB.y" r="4" class="lab-point" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text :x="cx + 8" :y="cy - 10" font-size="11" fill="var(--j5-amber)">d = {{ fmtNum(d) }}</text>
        <text :x="cx + 10" :y="cy + 22" font-size="11" fill="var(--j5-green)">r = {{ fmtNum(r) }}</text>
        <text :x="cx" :y="chordA.y - 8" text-anchor="middle" font-size="11" fill="var(--j5-blue)">弦长 {{ fmtNum(chordLen) }}</text>
      </template>

      <template v-else-if="tab === 'central'">
        <path :d="sectorPath" class="lab-area-blue" />
        <line :x1="cx" :y1="cy" :x2="arcEnd.x" :y2="arcEnd.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="cx" :y1="cy" :x2="arcStart.x" :y2="arcStart.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="arcStart.x" :y1="arcStart.y" :x2="arcEnd.x" :y2="arcEnd.y" stroke="var(--j5-blue)" stroke-width="2.5" />
        <text :x="arcStart.x + 8" :y="arcStart.y + 12" font-size="11" fill="var(--j5-blue)">A</text>
        <text :x="arcEnd.x + 8" :y="arcEnd.y" font-size="11" fill="var(--j5-blue)">B</text>
        <text :x="cx - 14" :y="cy + 18" font-size="11" fill="var(--j5-amber)">O</text>
        <text x="388" y="60" text-anchor="middle" font-size="12" fill="var(--j5-amber)">∠AOB = {{ fmtNum(theta, 0) }}°</text>
        <text x="388" y="86" text-anchor="middle" font-size="11" class="lab-faint">弧 AB 的度数 = {{ fmtNum(theta, 0) }}°</text>
        <text x="388" y="110" text-anchor="middle" font-size="11" class="lab-faint">圆心角相等 ⇔ 弧相等 ⇔ 弦相等</text>
      </template>

      <template v-else-if="tab === 'inscribed'">
        <path :d="sectorPath" class="lab-area-blue" />
        <line :x1="cx" :y1="cy" :x2="arcStart.x" :y2="arcStart.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="cx" :y1="cy" :x2="arcEnd.x" :y2="arcEnd.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="inscribedP.x" :y1="inscribedP.y" :x2="arcStart.x" :y2="arcStart.y" class="lab-guide" stroke="var(--j5-green)" />
        <line :x1="inscribedP.x" :y1="inscribedP.y" :x2="arcEnd.x" :y2="arcEnd.y" class="lab-guide" stroke="var(--j5-green)" />
        <circle :cx="inscribedP.x" :cy="inscribedP.y" r="5" class="lab-point-green" />
        <text :x="inscribedP.x - 6" :y="inscribedP.y + 18" font-size="11" fill="var(--j5-green)">P</text>
        <text :x="arcStart.x + 8" :y="arcStart.y + 12" font-size="11" fill="var(--j5-blue)">A</text>
        <text :x="arcEnd.x + 8" :y="arcEnd.y" font-size="11" fill="var(--j5-blue)">B</text>
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text x="390" y="54" text-anchor="middle" font-size="12" fill="var(--j5-amber)">圆心角 ∠AOB = {{ fmtNum(theta, 0) }}°</text>
        <text x="390" y="80" text-anchor="middle" font-size="12" fill="var(--j5-green)">圆周角 ∠APB = {{ fmtNum(theta / 2, 1) }}°</text>
        <text x="390" y="106" text-anchor="middle" font-size="11" class="lab-faint">同弧所对圆周角 = 圆心角的一半</text>
      </template>

      <template v-else>
        <path :d="sectorPath" class="lab-area-amber" />
        <path :d="arcPath" fill="none" stroke="var(--j5-amber)" stroke-width="4" />
        <line :x1="cx" :y1="cy" :x2="arcStart.x" :y2="arcStart.y" class="lab-guide" stroke="var(--j5-amber)" />
        <line :x1="cx" :y1="cy" :x2="arcEnd.x" :y2="arcEnd.y" class="lab-guide" stroke="var(--j5-amber)" />
        <circle :cx="cx" :cy="cy" r="4" class="lab-point-amber" />
        <text x="388" y="54" text-anchor="middle" font-size="12" fill="var(--j5-amber)">n = {{ fmtNum(theta, 0) }}°，r = {{ fmtNum(r) }}</text>
        <text x="388" y="80" text-anchor="middle" font-size="11" class="lab-faint">弧长 l = nπr/180 = {{ fmtNum(arcLength) }}</text>
        <text x="388" y="106" text-anchor="middle" font-size="11" class="lab-faint">扇形面积 S = nπr²/360 = {{ fmtNum(sectorArea) }}</text>
        <text x="388" y="132" text-anchor="middle" font-size="11" class="lab-faint">S = ½lr，圆锥侧面积 S = πrl</text>
      </template>
    </svg>

    <div class="sliders">
      <label v-if="tab === 'concept'"><span>半径 r = {{ r }}</span><input v-model.number="radius" type="range" min="3" max="10" step="1" /></label>
      <label v-if="tab === 'three'"><span>顶角 ∠A = {{ triAngle }}°</span><input v-model.number="triAngle" type="range" min="30" max="80" step="5" /></label>
      <template v-if="tab === 'chord'">
        <label><span>半径 r = {{ radius }}</span><input v-model.number="radius" type="range" min="4" max="10" step="1" /></label>
        <label><span>弦心距 d = {{ fmtNum(d) }}</span><input v-model.number="dist" type="range" min="0" :max="Math.max(1, radius - 1)" step="0.5" /></label>
      </template>
      <label v-if="tab === 'central'"><span>圆心角 θ = {{ fmtNum(theta, 0) }}°</span><input v-model.number="angle" type="range" min="10" max="330" step="10" /></label>
      <label v-if="tab === 'inscribed'"><span>圆心角 θ = {{ fmtNum(theta, 0) }}°</span><input v-model.number="angle" type="range" min="20" max="340" step="10" /></label>
      <template v-if="tab === 'arc'">
        <label><span>半径 r = {{ radius }}</span><input v-model.number="radius" type="range" min="3" max="10" step="1" /></label>
        <label><span>圆心角 n = {{ fmtNum(theta, 0) }}°</span><input v-model.number="angle" type="range" min="15" max="330" step="15" /></label>
      </template>
    </div>
    <div class="readout">
      <span>半径 r = {{ fmtNum(r) }}</span>
      <span v-if="tab === 'chord'">d² + (弦长/2)² = r²</span>
      <span v-if="tab === 'inscribed'">圆周角 = {{ fmtNum(theta / 2, 1) }}°</span>
      <span v-if="tab === 'arc'">弧长 ≈ {{ fmtNum(arcLength) }}</span>
      <span v-if="tab === 'arc'">扇形面积 ≈ {{ fmtNum(sectorArea) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
