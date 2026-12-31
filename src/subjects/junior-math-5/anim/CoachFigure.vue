<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { coachVisuals, type CoachVisual } from './coachVisuals'
import { pingPong } from './useLabLoop'
import { fmtNum, sampleCurve } from './plot'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

const visual = computed<CoachVisual>(() => {
  const list = coachVisuals[props.lessonId] ?? []
  return list[props.tabIndex] ?? list[0] ?? { kind: 'quadratic', mode: 'concept', caption: '动态示意', param: 2 }
})
const param = ref(0)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = visual.value.param ?? 0
  },
  { immediate: true }
)
const p = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const pulse = computed(() => (props.playing ? 1 + 0.35 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 1))

const sliderCfg = computed<{ min: number; max: number; step: number; label: string }>(() => {
  const k = visual.value.kind
  if (k === 'quadratic') return { min: -4, max: 4, step: 1, label: '系数 / 参数' }
  if (k === 'quadfunc') return { min: -3, max: 3, step: 0.5, label: '二次项系数 a' }
  if (k === 'inverse') return { min: -6, max: 6, step: 1, label: '比例系数 k' }
  if (k === 'rotate') return { min: 0, max: 360, step: 15, label: '旋转角 θ' }
  if (k === 'circle') return { min: 20, max: 340, step: 10, label: '圆心角 / 角度' }
  return { min: 1, max: 10, step: 1, label: '距离 / 半径' }
})

/* ---------- 通用坐标图 ---------- */
const plot = { left: 56, right: 584, top: 26, bottom: 220 }
const xMin = -5
const xMax = 5
const yMin = -4
const yMax = 4
const px = (x: number) => plot.left + ((x - xMin) / (xMax - xMin)) * (plot.right - plot.left)
const py = (y: number) => plot.bottom - ((y - yMin) / (yMax - yMin)) * (plot.bottom - plot.top)

const curve = computed(() => {
  const k = visual.value.kind
  if (k === 'quadfunc') {
    const av = param.value === 0 ? 1 : param.value
    const h = visual.value.mode === 'vertex' ? 1 : 0
    const kv = visual.value.mode === 'vertex' ? -2 : -1
    const f = (x: number) => av * (x - h) * (x - h) + kv
    return sampleCurve(f, xMin, xMax, yMin, yMax, px, py, 160)
  }
  if (k === 'quadratic') {
    const a = 1
    const b = Number(param.value)
    const c = visual.value.mode === 'apply' ? -3 : 1
    return sampleCurve((x) => a * x * x + b * x + c, xMin, xMax, yMin, yMax, px, py, 160)
  }
  if (k === 'inverse') {
    const kk = param.value === 0 ? 1 : param.value
    return sampleCurve((x) => kk / x, xMin, xMax, yMin, yMax, px, py, 180, (x) => Math.abs(x) < 0.08)
  }
  return []
})

/* 动态点 */
const movingX = computed(() => xMin + (xMax - xMin) * p.value)
const dynamicPoint = computed(() => {
  const k = visual.value.kind
  const x = movingX.value
  if (k === 'quadfunc') {
    const av = param.value === 0 ? 1 : param.value
    const h = visual.value.mode === 'vertex' ? 1 : 0
    const kv = visual.value.mode === 'vertex' ? -2 : -1
    return { x, y: av * (x - h) * (x - h) + kv }
  }
  if (k === 'quadratic') {
    const b = Number(param.value)
    const c = visual.value.mode === 'apply' ? -3 : 1
    return { x, y: x * x + b * x + c }
  }
  if (k === 'inverse') {
    const kk = param.value === 0 ? 1 : param.value
    const xv = Math.abs(x) < 0.1 ? (x < 0 ? -0.4 : 0.4) : x
    return { x: xv, y: kk / xv }
  }
  return { x: 0, y: 0 }
})

/* 旋转图形 */
const rotateAngle = computed(() => (visual.value.mode === 'center' ? 180 : Number(param.value) * (props.playing ? p.value : 1)))
function rotPoint(x: number, y: number, deg: number) {
  const r = (deg * Math.PI) / 180
  return { x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r) }
}
const rotBase = [
  { x: -1.6, y: 1.2 },
  { x: 0.8, y: 1.5 },
  { x: 0.2, y: -1.2 }
]
const rotOrig = computed(() => rotBase.map((pt) => `${320 + pt.x * 46},${130 - pt.y * 46}`).join(' '))
const rotNow = computed(() =>
  rotBase
    .map((pt) => {
      const q = rotPoint(pt.x, pt.y, rotateAngle.value)
      return `${320 + q.x * 46},${130 - q.y * 46}`
    })
    .join(' ')
)

/* 圆 */
const angle = computed(() => {
  if (visual.value.kind === 'circle') return visual.value.mode === 'arc' ? Number(param.value) : Math.max(20, Math.min(340, Number(param.value) * (props.playing ? 0.4 + 0.6 * p.value : 1)))
  return 90
})
const circleR = 86
const arcEnd = computed(() => ({ x: 220 + circleR * Math.cos((angle.value * Math.PI) / 180), y: 126 - circleR * Math.sin((angle.value * Math.PI) / 180) }))
const arcLarge = computed(() => (angle.value > 180 ? 1 : 0))
const arcD = computed(() => `M ${220 + circleR} 126 A ${circleR} ${circleR} 0 ${arcLarge.value} 0 ${arcEnd.value.x.toFixed(1)} ${arcEnd.value.y.toFixed(1)}`)
const sectorD = computed(() => `M 220 126 L ${220 + circleR} 126 A ${circleR} ${circleR} 0 ${arcLarge.value} 0 ${arcEnd.value.x.toFixed(1)} ${arcEnd.value.y.toFixed(1)} Z`)
const inscribed = computed(() => ({ x: 220 + circleR * Math.cos(((angle.value / 2 + 180) * Math.PI) / 180), y: 126 - circleR * Math.sin(((angle.value / 2 + 180) * Math.PI) / 180) }))

/* 直线与圆 / 正多边形 */
const lineDist = computed(() => Math.max(0, Math.min(150, Number(param.value) * 12)))
const polyN = computed(() => Math.max(3, Math.min(8, Math.round(Number(param.value)))))
const polyPts = computed(() =>
  Array.from({ length: polyN.value }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / polyN.value
    return `${(510 + 64 * Math.cos(a)).toFixed(1)},${(126 + 64 * Math.sin(a)).toFixed(1)}`
  }).join(' ')
)

const formulaText = computed(() => {
  const k = visual.value.kind
  if (k === 'quadfunc') {
    const av = param.value === 0 ? 1 : param.value
    return `y = ${fmtNum(av)}x² − 1，a ${av > 0 ? '> 0 开口向上' : '< 0 开口向下'}`
  }
  if (k === 'quadratic') {
    const b = Number(param.value)
    const c = visual.value.mode === 'apply' ? -3 : 1
    return `x² ${b >= 0 ? '+' : '−'} ${fmtNum(Math.abs(b))}x ${c >= 0 ? '+' : '−'} ${fmtNum(Math.abs(c))} = 0，Δ = ${fmtNum(b * b - 4 * c)}`
  }
  if (k === 'inverse') {
    const kk = param.value === 0 ? 1 : param.value
    return `y = ${fmtNum(kk)}/x，双曲线位于 ${kk > 0 ? '第一、三' : '第二、四'}象限`
  }
  if (k === 'rotate') return `旋转角 θ = ${fmtNum(rotateAngle.value, 0)}°，OA = OA′`
  if (k === 'circle') return `圆心角 ${fmtNum(angle.value, 0)}°，圆周角 ${fmtNum(angle.value / 2, 1)}°`
  return `d = ${fmtNum(lineDist.value / 12, 1)}r；正 ${polyN.value} 边形中心角 ${fmtNum(360 / polyN.value, 1)}°`
})
</script>

<template>
  <div class="player cf-figure coach-figure">
    <div class="cf-head">
      <span class="cf-caption">{{ visual.caption }}</span>
      <span class="cf-step">步骤 {{ step + 1 }}</span>
    </div>
    <svg class="cf-svg" viewBox="0 0 640 250" role="img" :aria-label="visual.caption">
      <rect x="6" y="6" width="628" height="238" rx="12" class="cf-bg" />

      <template v-if="visual.kind === 'quadfunc' || visual.kind === 'quadratic' || visual.kind === 'inverse'">
        <g v-for="g in [-4, -3, -2, -1, 1, 2, 3, 4]" :key="'x' + g">
          <line :x1="px(g)" :y1="plot.top" :x2="px(g)" :y2="plot.bottom" class="cf-grid" />
          <text :x="px(g)" :y="plot.bottom + 16" text-anchor="middle" font-size="9" class="cf-faint">{{ g }}</text>
        </g>
        <g v-for="g in [-3, -2, -1, 1, 2, 3]" :key="'y' + g">
          <line :x1="plot.left" :y1="py(g)" :x2="plot.right" :y2="py(g)" class="cf-grid" />
          <text :x="plot.left - 7" :y="py(g) + 3" text-anchor="end" font-size="9" class="cf-faint">{{ g }}</text>
        </g>
        <line :x1="plot.left" :y1="py(0)" :x2="plot.right" :y2="py(0)" class="cf-axis" />
        <line :x1="px(0)" :y1="plot.top" :x2="px(0)" :y2="plot.bottom" class="cf-axis" />
        <polyline v-for="(seg, i) in curve" :key="'c' + i" :points="seg" fill="none" class="cf-curve" />
        <circle
          v-if="dynamicPoint.y >= yMin && dynamicPoint.y <= yMax && dynamicPoint.x >= xMin && dynamicPoint.x <= xMax"
          :cx="px(dynamicPoint.x)"
          :cy="py(dynamicPoint.y)"
          :r="5 * pulse"
          class="cf-point"
        />
        <rect x="404" y="30" width="170" height="46" rx="8" class="cf-area" />
        <text x="489" y="49" text-anchor="middle" font-size="11" fill="var(--j5-amber)">{{ formulaText }}</text>
        <text x="489" y="67" text-anchor="middle" font-size="10" class="cf-faint">随步骤与播放动态变化</text>
      </template>

      <template v-else-if="visual.kind === 'rotate'">
        <g v-for="i in 11" :key="'rv' + i">
          <line :x1="i * 48" y1="20" :x2="i * 48" y2="230" class="cf-grid" />
          <line x1="30" :y1="i * 19 + 20" x2="610" :y2="i * 19 + 20" class="cf-grid" />
        </g>
        <polygon :points="rotOrig" class="cf-shape-blue" />
        <polygon :points="rotNow" class="cf-shape-amber" />
        <circle cx="320" cy="130" r="4" class="cf-point" />
        <text x="328" y="148" font-size="10" class="cf-faint">O</text>
        <text x="480" y="42" text-anchor="middle" font-size="12" fill="var(--j5-amber)">{{ formulaText }}</text>
        <text x="480" y="64" text-anchor="middle" font-size="10" class="cf-faint">蓝：原图形 · 黄：旋转后</text>
        <text x="186" y="146" text-anchor="end" font-size="10" class="cf-faint">对应点到 O 距离相等</text>
      </template>

      <template v-else-if="visual.kind === 'circle'">
        <circle cx="220" cy="126" :r="circleR" class="cf-circle" />
        <path v-if="visual.mode === 'arc'" :d="sectorD" class="cf-area-fill" />
        <path :d="arcD" fill="none" stroke="var(--j5-amber)" stroke-width="3" />
        <line x1="220" y1="126" :x2="arcEnd.x" :y2="arcEnd.y" class="cf-guide" />
        <line x1="220" y1="126" x2="306" y2="126" class="cf-guide" />
        <line v-if="visual.mode === 'inscribed'" :x1="inscribed.x" :y1="inscribed.y" x2="306" y2="126" class="cf-guide" stroke="var(--j5-green)" />
        <line v-if="visual.mode === 'inscribed'" :x1="inscribed.x" :y1="inscribed.y" :x2="arcEnd.x" :y2="arcEnd.y" class="cf-guide" stroke="var(--j5-green)" />
        <circle v-if="visual.mode === 'inscribed'" :cx="inscribed.x" :cy="inscribed.y" r="5" class="cf-point-green" />
        <circle cx="220" cy="126" r="4" class="cf-point" />
        <text x="420" y="66" text-anchor="middle" font-size="12" fill="var(--j5-amber)">{{ formulaText }}</text>
        <text x="420" y="94" text-anchor="middle" font-size="10" class="cf-faint">弧长 l = nπr/180，扇形 S = ½lr</text>
        <text x="420" y="120" text-anchor="middle" font-size="10" class="cf-faint">{{ visual.mode === 'inscribed' ? '同弧所对圆周角是圆心角一半' : '同圆中圆心角、弧、弦相对应' }}</text>
      </template>

      <template v-else>
        <circle v-if="visual.mode !== 'polygon'" cx="220" cy="126" :r="circleR" class="cf-circle" />
        <template v-if="visual.mode === 'polygon'">
          <circle cx="510" cy="126" r="64" class="cf-circle" />
          <polygon :points="polyPts" class="cf-shape-blue" />
          <line x1="510" y1="126" x2="510" y2="62" class="cf-guide" />
          <text x="510" y="110" text-anchor="end" font-size="10" class="cf-faint">R</text>
        </template>
        <template v-else>
          <line x1="60" :y1="126 + lineDist" x2="580" :y2="126 + lineDist" stroke="var(--j5-blue)" stroke-width="2.5" />
          <line x1="220" y1="126" x2="220" :y2="126 + lineDist" class="cf-guide" stroke-dasharray="4 4" />
          <circle cx="220" cy="126" r="4" class="cf-point" />
          <text x="230" y="146" font-size="10" class="cf-faint">O</text>
        </template>
        <text x="460" y="42" text-anchor="middle" font-size="11" fill="var(--j5-amber)">{{ formulaText }}</text>
        <text x="460" y="66" text-anchor="middle" font-size="10" class="cf-faint">{{ visual.mode === 'tangent' ? '切线垂直于过切点的半径' : visual.mode === 'incircle' ? '内心到三边距离相等' : 'd 与 r 决定位置关系' }}</text>
      </template>
    </svg>
    <div class="cf-sliders sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmtNum(param, 1) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ step + 1 }} / 4</span>
      <span>{{ playing ? '播放中：参数随时间变化' : '暂停：可拖动滑块或点击步骤' }}</span>
      <span>{{ visual.caption }}</span>
      <span>{{ formulaText }}</span>
    </div>
  </div>
</template>
