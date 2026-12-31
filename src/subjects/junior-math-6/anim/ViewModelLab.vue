<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'
import { fmtNum } from './plot'

type Tab = 'projection' | 'draw' | 'restore'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'projection', label: '投影' },
  { value: 'draw', label: '三视图的画法' },
  { value: 'restore', label: '由三视图想象几何体' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() => (props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS))
const initial = props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
  ? props.initialTab
  : (allowedTabs.value[0]?.value ?? 'projection')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '投影与视图实验室')

const objH = ref(3)
const sunAngle = ref(45)
const len = ref(5)
const wid = ref(3)
const hei = ref(4)
const coneR = ref(2)
const coneH = ref(4)
const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5400, (p) => { t.value = p })

const effObjH = computed(() => (playing.value ? 1.5 + 2.5 * pingPong(t.value) : Number(objH.value)))
const effSun = computed(() => (playing.value ? 30 + 30 * pingPong(t.value) : Number(sunAngle.value)))
const effLen = computed(() => Number(len.value))
const effWid = computed(() => Number(wid.value))
const effHei = computed(() => Number(hei.value))
const effConeR = computed(() => Number(coneR.value))
const effConeH = computed(() => Number(coneH.value))

/* 投影：平行投影影长 */
const sunRad = computed(() => (effSun.value * Math.PI) / 180)
const shadowLen = computed(() => effObjH.value / Math.tan(sunRad.value))
const poleScale = computed(() => 150 / Math.max(1, effObjH.value, shadowLen.value))
const pole = computed(() => ({
  x: 150,
  groundY: 250,
  height: effObjH.value * poleScale.value,
  shadow: shadowLen.value * poleScale.value
}))

/* 三视图尺寸 */
const viewScale = computed(() => Math.min(20, 160 / Math.max(effLen.value, 1), 90 / Math.max(effWid.value, effHei.value, 1)))
const viewGeo = computed(() => ({
  l: effLen.value * viewScale.value,
  w: effWid.value * viewScale.value,
  h: effHei.value * viewScale.value
}))
const effViewLen = computed(() => effLen.value)
const effViewWid = computed(() => effWid.value)
const effViewHei = computed(() => effHei.value)

/* 由三视图还原圆锥 */
const coneGeo = computed(() => {
  const r = effConeR.value
  const h = effConeH.value
  const l = Math.sqrt(r * r + h * h)
  const scale = Math.min(26, 110 / Math.max(r, h * 0.7, 1))
  return { r, h, l, rpx: r * scale, hpx: h * scale, scale }
})
const coneVolume = computed(() => (Math.PI * effConeR.value ** 2 * effConeH.value) / 3)
const coneLateral = computed(() => Math.PI * effConeR.value * coneGeo.value.l)

const formula = computed(() => {
  if (tab.value === 'projection') {
    const h = effObjH.value
    const s = shadowLen.value
    return `平行投影：物体高 h = ${fmtNum(h, 2)}，太阳高度角 θ = ${fmtNum(effSun.value, 0)}° ⇒ 影长 = h/tanθ = ${fmtNum(s, 2)}`
  }
  if (tab.value === 'draw') {
    const l = effViewLen.value
    const w = effViewWid.value
    const hh = effViewHei.value
    return `长方体长 ${fmtNum(l, 0)}、宽 ${fmtNum(w, 0)}、高 ${fmtNum(hh, 0)}：主视图 ${fmtNum(l, 0)}×${fmtNum(hh, 0)}，左视图 ${fmtNum(w, 0)}×${fmtNum(hh, 0)}，俯视图 ${fmtNum(l, 0)}×${fmtNum(w, 0)}`
  }
  const r = effConeR.value
  const h = effConeH.value
  return `三视图：两等腰三角形 + 带圆心圆 ⇒ 圆锥（r = ${fmtNum(r, 1)}，h = ${fmtNum(h, 1)}，母线 l = ${fmtNum(coneGeo.value.l, 2)}）；V = ${fmtNum(coneVolume.value, 2)}，S侧 = ${fmtNum(coneLateral.value, 2)}`
})
const notes = computed(() => {
  if (tab.value === 'projection') return '太阳光可看作平行光，同一时刻物高与影长成比例；路灯、灯泡等点光源形成中心投影，投影线交于一点。正投影的投影线垂直于投影面，物体平行于投影面时正投影与原图形全等。'
  if (tab.value === 'draw') return '三视图位置：主视图在左上，俯视图在主视图正下方，左视图在主视图正右方；大小关系：主视图与俯视图长对正、主视图与左视图高平齐、左视图与俯视图宽相等；不可见轮廓线画虚线。'
  return '由三视图还原几何体要先抓特征视图，再综合三个视图确定形状和尺寸。圆锥侧面展开图是扇形，弧长等于底面周长 2πr，侧面积 S = πrl，体积 V = 1/3 πr²h。'
})

watch(tab, () => {
  stop()
  t.value = 0
})
function resetAll() {
  resetLoop()
  objH.value = 3
  sunAngle.value = 45
  len.value = 5
  wid.value = 3
  hei.value = 4
  coneR.value = 2
  coneH.value = 4
}
</script>

<template>
  <div class="player jm6-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">拖动滑块或播放，观察投影、三视图与几何体尺寸</span>
    </div>
    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">{{ tb.label }}</button>
    </div>
    <div class="formula">{{ formula }}</div>

    <svg v-if="tab === 'projection'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="投影动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <line x1="40" y1="250" x2="600" y2="250" class="lab-axis" />
      <line :x1="pole.x" :y1="pole.groundY" :x2="pole.x" :y2="pole.groundY - pole.height" stroke="var(--j6-blue)" stroke-width="5" />
      <line :x1="pole.x" :y1="pole.groundY" :x2="pole.x + pole.shadow" :y2="pole.groundY" stroke="var(--j6-purple)" stroke-width="4" />
      <line :x1="pole.x" :y1="pole.groundY - pole.height" :x2="pole.x + pole.shadow" :y2="pole.groundY" class="lab-guide" stroke-dasharray="5 5" />
      <line :x1="pole.x - 90" :y1="pole.groundY - pole.height - 90 * Math.tan(sunRad)" :x2="pole.x + pole.shadow + 60" :y2="pole.groundY + 60 * Math.tan(sunRad)" class="lab-guide" stroke="var(--j6-amber)" stroke-dasharray="3 5" />
      <line :x1="pole.x - 140" :y1="pole.groundY - pole.height - 140 * Math.tan(sunRad)" :x2="pole.x - 40" :y2="pole.groundY - pole.height - 40 * Math.tan(sunRad)" class="lab-guide" stroke="var(--j6-amber)" />
      <text :x="pole.x" :y="pole.groundY - pole.height - 10" text-anchor="middle" font-size="12" fill="var(--j6-blue)">物高 h = {{ fmtNum(effObjH, 2) }}</text>
      <text :x="pole.x + pole.shadow / 2" :y="pole.groundY + 20" text-anchor="middle" font-size="12" fill="var(--j6-purple)">影长 = {{ fmtNum(shadowLen, 2) }}</text>
      <text x="486" y="64" font-size="12" fill="var(--j6-amber)">太阳高度角 θ = {{ fmtNum(effSun, 0) }}°</text>
      <text x="486" y="92" font-size="12" class="lab-faint">平行光 ⇒ 物高 : 影长 = tan θ</text>
      <circle :cx="pole.x" :cy="pole.groundY" r="4" class="lab-point-green" />
      <text x="320" y="304" text-anchor="middle" font-size="12" class="lab-faint">同一时刻、同一地点，物高与影长成比例</text>
    </svg>

    <svg v-else-if="tab === 'draw'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="三视图动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <!-- 主视图 -->
      <rect x="110" y="46" :width="viewGeo.l" :height="viewGeo.h" class="lab-shape-blue" />
      <text x="110" y="32" font-size="12" fill="var(--j6-blue)">主视图（长 × 高）</text>
      <text :x="110 + viewGeo.l / 2" :y="46 + viewGeo.h + 18" text-anchor="middle" font-size="11" class="lab-faint">长 {{ fmtNum(effViewLen, 0) }}</text>
      <!-- 左视图：位于主视图正右方 -->
      <rect :x="110 + viewGeo.l + 60" y="46" :width="viewGeo.w" :height="viewGeo.h" class="lab-shape-amber" />
      <text :x="110 + viewGeo.l + 60" y="32" font-size="12" fill="var(--j6-amber)">左视图（宽 × 高）</text>
      <text :x="110 + viewGeo.l + 60 + viewGeo.w / 2" :y="46 + viewGeo.h + 18" text-anchor="middle" font-size="11" class="lab-faint">宽 {{ fmtNum(effViewWid, 0) }}</text>
      <!-- 俯视图：位于主视图正下方 -->
      <rect x="110" :y="46 + viewGeo.h + 40" :width="viewGeo.l" :height="viewGeo.w" class="lab-shape-green" />
      <text x="110" :y="46 + viewGeo.h + 32" font-size="12" fill="var(--j6-green)">俯视图（长 × 宽）</text>
      <!-- 尺寸对齐线 -->
      <line :x1="110" :y1="46" :x2="110" :y2="46 + viewGeo.h + 40 + viewGeo.w" class="lab-guide" stroke-dasharray="3 5" />
      <line :x1="110 + viewGeo.l" :y1="46" :x2="110 + viewGeo.l" :y2="46 + viewGeo.h + 40 + viewGeo.w" class="lab-guide" stroke-dasharray="3 5" />
      <line :x1="110" :y1="46 + viewGeo.h" :x2="110 + viewGeo.l + 60 + viewGeo.w" :y2="46 + viewGeo.h" class="lab-guide" stroke-dasharray="3 5" />
      <text x="320" y="304" text-anchor="middle" font-size="12" class="lab-faint">长对正 · 高平齐 · 宽相等；可见轮廓线画实线，不可见轮廓线画虚线</text>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="由三视图想象几何体动态演示">
      <rect x="8" y="8" width="624" height="304" rx="14" class="lab-panel" />
      <g>
        <polygon points="150,60 90,190 210,190" class="lab-shape-blue" />
        <text x="150" y="46" text-anchor="middle" font-size="12" fill="var(--j6-blue)">主视图</text>
        <polygon points="300,60 240,190 360,190" class="lab-shape-amber" />
        <text x="300" y="46" text-anchor="middle" font-size="12" fill="var(--j6-amber)">左视图</text>
        <circle cx="470" cy="150" :r="Math.max(20, coneGeo.rpx)" class="lab-shape-green" />
        <circle cx="470" cy="150" r="4" class="lab-point" />
        <text x="470" y="46" text-anchor="middle" font-size="12" fill="var(--j6-green)">俯视图</text>
        <text x="150" y="214" text-anchor="middle" font-size="11" class="lab-faint">腰长 = 母线 l = {{ fmtNum(coneGeo.l, 2) }}</text>
        <text x="470" y="214" text-anchor="middle" font-size="11" class="lab-faint">半径 r = {{ fmtNum(effConeR, 1) }}</text>
        <text x="320" y="252" text-anchor="middle" font-size="13" fill="var(--j6-amber)">几何体：圆锥（高 h = {{ fmtNum(effConeH, 1) }}）</text>
        <text x="320" y="278" text-anchor="middle" font-size="12" class="lab-faint">V = 1/3 πr²h = {{ fmtNum(coneVolume, 2) }} · S侧 = πrl = {{ fmtNum(coneLateral, 2) }}</text>
        <circle :cx="470 + coneGeo.rpx * Math.cos(t * Math.PI * 2)" :cy="150 + coneGeo.rpx * Math.sin(t * Math.PI * 2)" r="4" class="lab-point-amber" />
      </g>
    </svg>

    <div class="sliders">
      <template v-if="tab === 'projection'">
        <label><span>物体高度 h = {{ fmtNum(effObjH, 2) }}</span><input v-model.number="objH" type="range" min="1.5" max="4" step="0.5" /></label>
        <label><span>太阳高度角 θ = {{ fmtNum(effSun, 0) }}°</span><input v-model.number="sunAngle" type="range" min="30" max="60" step="5" /></label>
      </template>
      <template v-if="tab === 'draw'">
        <label><span>长 = {{ fmtNum(len, 0) }}</span><input v-model.number="len" type="range" min="2" max="8" step="1" /></label>
        <label><span>宽 = {{ fmtNum(wid, 0) }}</span><input v-model.number="wid" type="range" min="2" max="6" step="1" /></label>
        <label><span>高 = {{ fmtNum(hei, 0) }}</span><input v-model.number="hei" type="range" min="2" max="6" step="1" /></label>
      </template>
      <template v-if="tab === 'restore'">
        <label><span>底面半径 r = {{ fmtNum(coneR, 1) }}</span><input v-model.number="coneR" type="range" min="1" max="4" step="0.5" /></label>
        <label><span>高 h = {{ fmtNum(coneH, 1) }}</span><input v-model.number="coneH" type="range" min="2" max="6" step="0.5" /></label>
      </template>
    </div>
    <div class="readout">
      <span v-if="tab === 'projection'">影长 = {{ fmtNum(shadowLen, 2) }}</span>
      <span v-if="tab === 'draw'">主视图 {{ fmtNum(effViewLen, 0) }} × {{ fmtNum(effViewHei, 0) }}</span>
      <span v-if="tab === 'draw'">俯视图 {{ fmtNum(effViewLen, 0) }} × {{ fmtNum(effViewWid, 0) }}</span>
      <span v-if="tab === 'restore'">母线 l = {{ fmtNum(coneGeo.l, 2) }}</span>
      <span v-if="tab === 'restore'">V ≈ {{ fmtNum(coneVolume, 2) }}</span>
    </div>
    <p class="note">{{ notes }}</p>
    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="resetAll">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
