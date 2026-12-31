<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'concept' | 'center' | 'symmetric' | 'origin'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '图形的旋转' },
  { value: 'center', label: '中心对称' },
  { value: 'symmetric', label: '中心对称图形' },
  { value: 'origin', label: '关于原点对称' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '旋转实验室')

const angle = ref(90)
const sides = ref(4)
const px = ref(3)
const py = ref(2)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(6000, (p) => { t.value = p })

const effAngle = computed(() => {
  if (tab.value === 'center') return 180
  if (playing.value && tab.value === 'concept') return 360 * t.value
  if (playing.value && tab.value === 'origin') return 180 * t.value
  return Number(angle.value)
})
const rad = computed(() => (effAngle.value * Math.PI) / 180)
const cx = 220
const cy = 150
const scale = 26
const basePts = [
  { x: -2.4, y: 1.4 },
  { x: 1.2, y: 1.8 },
  { x: 0.4, y: -1.6 }
]
function rot(p: { x: number; y: number }, r: number) {
  return { x: p.x * Math.cos(r) - p.y * Math.sin(r), y: p.x * Math.sin(r) + p.y * Math.cos(r) }
}
const toSvg = (p: { x: number; y: number }) => `${(cx + p.x * scale).toFixed(1)},${(cy - p.y * scale).toFixed(1)}`
const original = basePts.map(toSvg).join(' ')
const rotated = computed(() => basePts.map((p) => toSvg(rot(p, rad.value))).join(' '))
const arcR = 46
const arcEnd = computed(() => ({ x: cx + arcR * Math.cos(-rad.value), y: cy + arcR * Math.sin(-rad.value) }))
const arcPath = computed(() => {
  const a = effAngle.value
  if (a <= 0.01) return ''
  const large = Math.min(360, a) > 180 ? 1 : 0
  const r = arcR
  return `M ${cx + r} ${cy} A ${r} ${r} 0 ${large} 0 ${arcEnd.value.x.toFixed(1)} ${arcEnd.value.y.toFixed(1)}`
})

const polyPts = computed(() => {
  const n = Math.max(3, Math.round(Number(sides.value)))
  const R = 80
  return Array.from({ length: n }, (_, i) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / n
    return { x: 220 + R * Math.cos(ang), y: 155 + R * Math.sin(ang) }
  })
})
const polyStr = computed(() => polyPts.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '))
const isCentral = computed(() => Math.round(Number(sides.value)) % 2 === 0)

/* 坐标平面（关于原点对称） */
const ox = 320
const oy = 150
const unit = 26
const pS = computed(() => ({ x: ox + Number(px.value) * unit, y: oy - Number(py.value) * unit }))
const pInv = computed(() => ({ x: ox - Number(px.value) * unit, y: oy + Number(py.value) * unit }))
const originRot = computed(() => rot({ x: Number(px.value), y: Number(py.value) }, rad.value))
const originS = computed(() => ({ x: ox + originRot.value.x * unit, y: oy - originRot.value.y * unit }))

const formula = computed(() => {
  if (tab.value === 'concept') {
    return `绕点 O 旋转 ${fmtNum(effAngle.value, 0)}°：对应点到旋转中心距离相等（OA = OA′），对应点与 O 连线所成角等于旋转角，旋转前后图形全等`
  }
  if (tab.value === 'center') return '中心对称：绕对称中心旋转 180° 后能与另一个图形重合；对称点连线经过对称中心且被对称中心平分'
  if (tab.value === 'symmetric') {
    const n = Math.round(Number(sides.value))
    return `正 ${n} 边形：${isCentral.value ? '是中心对称图形（绕中心旋转 180° 与自身重合）' : '不是中心对称图形（旋转 180° 后不能与自身重合）'}；边数为偶数时才为中心对称图形`
  }
  return `点 P(${fmtNum(Number(px.value))}, ${fmtNum(Number(py.value))}) 关于原点对称的点 P′(${fmtNum(-Number(px.value))}, ${fmtNum(-Number(py.value))})；规律：(x, y) → (−x, −y)`
})
const notes = computed(() => {
  if (tab.value === 'concept') return '旋转由旋转中心、旋转方向和旋转角三要素确定；旋转只改变图形位置，不改变图形形状和大小。'
  if (tab.value === 'center') return '中心对称是两个图形之间的关系；成中心对称的两个图形全等，对应线段平行（或在同一直线上）且相等。'
  if (tab.value === 'symmetric') return '中心对称图形是一个图形自身的性质：绕某一点旋转 180° 后能与原来的图形重合；注意与“中心对称”的区别。'
  return '关于原点对称的点的坐标横、纵坐标都互为相反数；可与关于 x 轴对称 (x, −y)、关于 y 轴对称 (−x, y) 对比记忆。'
})
watch(tab, () => {
  stop()
  t.value = 0
  if (tab.value === 'concept') angle.value = 90
  if (tab.value === 'origin') angle.value = 90
})
function resetAll() {
  resetLoop()
  angle.value = 90
  sides.value = 4
  px.value = 3
  py.value = 2
}
</script>

<template>
  <div class="player jm5-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动旋转角或播放，观察对应点与坐标变化</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg v-if="tab !== 'origin'" class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="旋转动态演示">
      <rect x="8" y="8" width="624" height="294" rx="14" class="lab-panel" />
      <template v-if="tab === 'symmetric'">
        <circle cx="220" cy="155" r="104" class="lab-guide" stroke-dasharray="4 6" />
        <polygon :points="polyStr" class="lab-shape-blue" />
        <circle cx="220" cy="155" r="5" class="lab-point-amber" />
        <text x="220" y="145" text-anchor="middle" font-size="11" class="lab-faint">对称中心 O</text>
        <text x="440" y="112" text-anchor="middle" font-size="14" :fill="isCentral ? 'var(--j5-green)' : 'var(--j5-red)'">
          {{ isCentral ? '✓ 是中心对称图形' : '✗ 不是中心对称图形' }}
        </text>
        <text x="440" y="150" text-anchor="middle" font-size="12" class="lab-faint">旋转 180° 后：</text>
        <text x="440" y="176" text-anchor="middle" font-size="12" class="lab-faint">{{ isCentral ? '与原图形完全重合' : '无法与原图形重合' }}</text>
        <text x="440" y="214" text-anchor="middle" font-size="12" class="lab-faint">偶数边正多边形是中心对称图形</text>
      </template>
      <template v-else>
        <g class="lab-grid-lines">
          <line v-for="i in 13" :key="'v' + i" :x1="i * 46" y1="24" :x2="i * 46" y2="278" class="lab-grid" />
          <line v-for="i in 6" :key="'h' + i" :x1="34" :y1="i * 44" :x2="606" :y2="i * 44" class="lab-grid" />
        </g>
        <polygon :points="original" class="lab-shape-blue" />
        <polygon :points="rotated" class="lab-shape-amber" />
        <g v-for="(p, i) in basePts" :key="'line' + i">
          <line :x1="cx + p.x * scale" :y1="cy - p.y * scale" :x2="cx + rot(p, rad).x * scale" :y2="cy - rot(p, rad).y * scale" class="lab-guide" stroke-dasharray="4 4" />
        </g>
        <circle :cx="cx" :cy="cy" r="5" class="lab-point-amber" />
        <text :x="cx - 16" :y="cy + 20" font-size="11" class="lab-faint">O</text>
        <path v-if="arcPath" :d="arcPath" fill="none" stroke="var(--j5-purple)" stroke-width="2" />
        <text x="470" y="52" text-anchor="middle" font-size="13" fill="var(--j5-amber)">旋转角 θ = {{ fmtNum(effAngle, 0) }}°</text>
        <text x="470" y="78" text-anchor="middle" font-size="11" class="lab-faint">蓝色：原图形</text>
        <text x="470" y="98" text-anchor="middle" font-size="11" class="lab-faint">黄色：旋转后图形</text>
        <text x="470" y="126" text-anchor="middle" font-size="11" class="lab-faint">OA = OA′，∠AOA′ = θ</text>
      </template>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="关于原点对称动态演示">
      <rect x="8" y="8" width="624" height="294" rx="14" class="lab-panel" />
      <g v-for="g in [-4, -3, -2, -1, 1, 2, 3, 4]" :key="'ox' + g">
        <line :x1="ox + g * unit" y1="30" :x2="ox + g * unit" y2="270" class="lab-grid" />
        <text :x="ox + g * unit" y="286" text-anchor="middle" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <g v-for="g in [-4, -3, -2, -1, 1, 2, 3, 4]" :key="'oy' + g">
        <line x1="70" :y1="oy - g * unit" x2="570" :y2="oy - g * unit" class="lab-grid" />
        <text x="58" :y="oy - g * unit + 3" text-anchor="end" font-size="10" class="lab-faint">{{ g }}</text>
      </g>
      <line x1="70" :y1="oy" x2="570" :y2="oy" class="lab-axis" />
      <line :x1="ox" y1="30" :x2="ox" y2="270" class="lab-axis" />
      <text x="562" :y="oy - 8" font-size="11" class="lab-faint">x</text>
      <text :x="ox + 8" y="40" font-size="11" class="lab-faint">y</text>
      <line :x1="pS.x" :y1="pS.y" :x2="pInv.x" :y2="pInv.y" class="lab-guide" stroke-dasharray="5 5" />
      <line :x1="pS.x" :y1="pS.y" :x2="originS.x" :y2="originS.y" stroke="var(--j5-purple)" stroke-width="1.5" stroke-dasharray="3 3" />
      <circle :cx="pS.x" :cy="pS.y" r="6" class="lab-point" />
      <text :x="pS.x + 8" :y="pS.y - 8" font-size="11" fill="var(--j5-blue)">P({{ px }}, {{ py }})</text>
      <circle :cx="pInv.x" :cy="pInv.y" r="6" class="lab-point-green" />
      <text :x="pInv.x - 8" :y="pInv.y + 18" text-anchor="end" font-size="11" class="lab-green-text">P′({{ -px }}, {{ -py }})</text>
      <circle :cx="originS.x" :cy="originS.y" r="4" class="lab-point-amber" />
      <circle :cx="ox" :cy="oy" r="4" class="lab-point-amber" />
      <text :x="ox + 8" :y="oy + 16" font-size="10" class="lab-faint">O</text>
      <rect x="404" y="34" width="188" height="70" rx="10" class="lab-area-amber" />
      <text x="498" y="56" text-anchor="middle" font-size="12" fill="var(--j5-amber)">旋转 {{ fmtNum(effAngle, 0) }}°</text>
      <text x="498" y="76" text-anchor="middle" font-size="11" class="lab-faint">P′ 坐标随旋转变化</text>
      <text x="498" y="94" text-anchor="middle" font-size="11" class="lab-faint">180° 时即为 (−x, −y)</text>
    </svg>

    <div class="sliders">
      <label v-if="tab === 'concept' || tab === 'origin'"><span>旋转角 θ = {{ fmtNum(effAngle, 0) }}°</span><input v-model.number="angle" type="range" min="0" max="360" step="15" /></label>
      <label v-if="tab === 'symmetric'"><span>正多边形边数 n = {{ sides }}</span><input v-model.number="sides" type="range" min="3" max="9" step="1" /></label>
      <template v-if="tab === 'origin'">
        <label><span>点 P 横坐标 x = {{ px }}</span><input v-model.number="px" type="range" min="-5" max="5" step="1" /></label>
        <label><span>点 P 纵坐标 y = {{ py }}</span><input v-model.number="py" type="range" min="-4" max="4" step="1" /></label>
      </template>
    </div>
    <div class="readout">
      <span>旋转中心：O</span>
      <span>旋转方向：逆时针</span>
      <span>旋转角：{{ fmtNum(effAngle, 0) }}°</span>
      <span v-if="tab === 'origin'">P({{ px }}, {{ py }}) → 关于原点对称 P′({{ -px }}, {{ -py }})</span>
      <span v-if="tab === 'origin'">当前旋转点：({{ fmtNum(originRot.x) }}, {{ fmtNum(originRot.y) }})</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
