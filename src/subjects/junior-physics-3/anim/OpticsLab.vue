<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'light-straight' | 'reflection' | 'plane-mirror' | 'refraction' | 'dispersion' | 'optics-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'light-straight')
const headTitle = computed(() => props.title || '光现象实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

/* 光的直线传播 / 小孔成像 */
const objectH = ref(60)
const screenDist = ref(200)
const pinholeDist = ref(180)
const imageH = computed(() => (objectH.value * screenDist.value) / pinholeDist.value)

/* 光的反射 */
const incReflect = ref(45)
const incReflectShown = computed(() => (playing.value ? 15 + 55 * pingPong(t.value) : incReflect.value))
const reflectGeom = computed(() => {
  const a = rad(incReflectShown.value)
  const L = 130
  const dx = Math.sin(a) * L
  const dy = Math.cos(a) * L
  return { O: { x: 320, y: 156 }, inX: 320 - dx, inY: 156 - dy, outX: 320 + dx, outY: 156 - dy, a: incReflectShown.value }
})

/* 平面镜成像 */
const objDist = ref(90)
const objDistShown = computed(() => (playing.value ? 35 + 110 * pingPong(t.value) : objDist.value))
const mirrorX = 340
const objX = computed(() => mirrorX - objDistShown.value)
const imgX = computed(() => mirrorX + objDistShown.value)

/* 光的折射 */
const incRefract = ref(45)
const medium = ref<'water' | 'glass'>('water')
const nMedium = computed(() => (medium.value === 'water' ? 1.33 : 1.5))
const refractDir = computed(() => {
  const a = rad(incRefract.value)
  const r = Math.asin(Math.sin(a) / nMedium.value)
  const L = 125
  return {
    inX: 320 - Math.sin(a) * L,
    inY: 140 - Math.cos(a) * L,
    outX: 320 + Math.sin(r) * L,
    outY: 140 + Math.cos(r) * L,
    rDeg: deg(r)
  }
})

/* 色散 */
const prismShift = computed(() => (playing.value ? 12 * Math.sin(t.value * Math.PI * 2) : 0))
const colors = ['#f87171', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#c084fc']

/* 反射+折射综合 */
const incBoth = ref(45)
const refractBoth = computed(() => {
  const a = rad(incBoth.value)
  const r = Math.asin(Math.sin(a) / 1.33)
  const L = 120
  return {
    inX: 320 - Math.sin(a) * L,
    inY: 140 - Math.cos(a) * L,
    refX: 320 + Math.sin(a) * L,
    refY: 140 - Math.cos(a) * L,
    outX: 320 + Math.sin(r) * L,
    outY: 140 + Math.cos(r) * L,
    rDeg: deg(r)
  }
})

const readout = computed(() => {
  switch (mode.value) {
    case 'light-straight':
      return `物距（小孔到物体）${pinholeDist.value} cm，像距（小孔到光屏）${screenDist.value} cm，像高 ${round(imageH.value, 1)} cm：倒立实像，像的形状与孔形状无关`
    case 'reflection':
      return `入射角 i = ${round(incReflectShown.value, 1)}°，反射角 r = ${round(incReflectShown.value, 1)}°：反射角等于入射角，三线共面、法线两侧`
    case 'plane-mirror':
      return `物距 u = ${round(objDistShown.value, 1)} cm，像距 v = ${round(objDistShown.value, 1)} cm：像与物关于镜面对称，等大、正立虚像`
    case 'refraction':
      return `入射角 i = ${incRefract.value}°，折射角 r = ${round(refractDir.value.rDeg, 1)}°（${medium.value === 'water' ? '空气→水' : '空气→玻璃'}）：折射角小于入射角，折射光线靠近法线`
    case 'dispersion':
      return '白光经三棱镜分解为红、橙、黄、绿、蓝、靛、紫；红光偏折最小，紫光偏折最大'
    default:
      return `入射角 ${incBoth.value}°，反射角 ${incBoth.value}°，折射角 ${round(refractBoth.value.rDeg, 1)}°：反射与折射同时发生，反射角等于入射角，光从空气斜射入水时折射角小于入射角`
  }
})
</script>

<template>
  <div class="player p8-lab optics-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8o-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8o-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8o-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8o-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e2e8f0" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察光路变化</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'light-straight'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="光的直线传播与小孔成像">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="60" y1="120" x2="590" y2="120" class="lab-muted" stroke-dasharray="5 4" />
        <line x1="120" y1="120" :y2="120 - objectH" x2="120" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8o-amber)" />
        <text x="120" y="220" text-anchor="middle" font-size="12" class="lab-amber">物体</text>
        <line x1="320" y1="40" x2="320" y2="200" class="lab-axis" stroke-width="3" />
        <line x1="306" y1="120" x2="334" y2="120" class="lab-bg" stroke-width="10" />
        <text x="320" y="32" text-anchor="middle" font-size="12" class="lab-muted">带小孔的挡板</text>
        <line x1="520" y1="50" x2="520" y2="200" class="lab-panel-stroke" stroke-width="3" />
        <text x="520" y="220" text-anchor="middle" font-size="12" class="lab-muted">光屏</text>
        <line x1="120" :y1="120 - objectH" x2="520" :y2="120 + imageH" class="lab-blue-stroke" stroke-width="2" />
        <line x1="120" y1="120" x2="520" :y2="120 - imageH" class="lab-amber-stroke" stroke-width="2" />
        <line x1="520" y1="120" :y2="120 + imageH" class="lab-blue-stroke" stroke-width="4" marker-end="url(#p8o-blue)" />
        <text x="450" :y="120 + imageH + 18" text-anchor="middle" font-size="12" class="lab-blue">倒立实像</text>
        <text x="320" y="214" text-anchor="middle" font-size="12" class="lab-green">光在同种均匀介质中沿直线传播 → 小孔成像</text>
      </svg>
    </div>

    <div v-else-if="mode === 'reflection'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="光的反射定律">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="80" y1="156" x2="560" y2="156" class="lab-axis" stroke-width="4" />
        <rect x="80" y="160" width="480" height="18" class="lab-panel-fill" />
        <line x1="320" y1="156" x2="320" y2="34" class="lab-muted" stroke-dasharray="6 4" stroke-width="2" />
        <text x="338" y="44" font-size="12" class="lab-muted">法线 N</text>
        <line :x1="reflectGeom.inX" :y1="reflectGeom.inY" x2="320" y2="156" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8o-amber)" />
        <line x1="320" y1="156" :x2="reflectGeom.outX" :y2="reflectGeom.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8o-blue)" />
        <text :x="reflectGeom.inX + 20" :y="reflectGeom.inY - 8" font-size="12" class="lab-amber">入射光线</text>
        <text :x="reflectGeom.outX - 70" :y="reflectGeom.outY - 8" font-size="12" class="lab-blue">反射光线</text>
        <text x="250" y="132" font-size="12" class="lab-amber">i = {{ round(reflectGeom.a, 1) }}°</text>
        <text x="352" y="132" font-size="12" class="lab-blue">r = {{ round(reflectGeom.a, 1) }}°</text>
        <circle cx="320" cy="156" r="5" class="lab-green-fill" />
        <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-text">反射定律：三线共面、法线两侧、反射角等于入射角、光路可逆</text>
      </svg>
    </div>

    <div v-else-if="mode === 'plane-mirror'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="平面镜成像">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect :x="mirrorX - 7" y="34" width="14" height="164" rx="4" class="lab-muted-fill" />
        <text :x="mirrorX" y="24" text-anchor="middle" font-size="12" class="lab-muted">平面镜</text>
        <line x1="70" y1="176" x2="570" y2="176" class="lab-axis" stroke-width="2" />
        <line :x1="objX" y1="176" :x2="objX" y2="108" class="lab-amber-stroke" stroke-width="5" marker-end="url(#p8o-amber)" />
        <text :x="objX" y="202" text-anchor="middle" font-size="12" class="lab-amber">物体</text>
        <line :x1="imgX" y1="176" :x2="imgX" y2="108" class="lab-blue-stroke" stroke-width="4" stroke-dasharray="7 5" />
        <text :x="imgX" y="202" text-anchor="middle" font-size="12" class="lab-blue">虚像</text>
        <line :x1="objX" y1="108" :x2="imgX" y2="108" class="lab-green-stroke" stroke-dasharray="4 4" />
        <line :x1="objX" y1="176" :x2="imgX" y2="176" class="lab-muted" stroke-dasharray="4 4" />
        <text :x="(objX + mirrorX) / 2" y="92" text-anchor="middle" font-size="12" class="lab-green">u = {{ round(objDistShown, 1) }} cm</text>
        <text :x="(mirrorX + imgX) / 2" y="92" text-anchor="middle" font-size="12" class="lab-green">v = {{ round(objDistShown, 1) }} cm</text>
        <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-text">像与物大小相等、到镜面距离相等、连线与镜面垂直、正立虚像</text>
      </svg>
    </div>

    <div v-else-if="mode === 'refraction'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="光的折射">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="0" y="140" width="640" height="90" class="lab-blue-fill" opacity="0.22" />
        <line x1="50" y1="140" x2="590" y2="140" class="lab-axis" stroke-width="3" />
        <text x="70" y="50" font-size="12" class="lab-muted">空气</text>
        <text x="70" y="188" font-size="12" class="lab-blue">{{ medium === 'water' ? '水' : '玻璃' }}</text>
        <line x1="320" y1="140" x2="320" y2="26" class="lab-muted" stroke-dasharray="6 4" stroke-width="2" />
        <line x1="320" y1="140" x2="320" y2="216" class="lab-muted" stroke-dasharray="6 4" stroke-width="2" />
        <line :x1="refractDir.inX" :y1="refractDir.inY" x2="320" y2="140" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8o-amber)" />
        <line x1="320" y1="140" :x2="refractDir.outX" :y2="refractDir.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8o-blue)" />
        <text x="246" y="128" font-size="12" class="lab-amber">i = {{ incRefract }}°</text>
        <text x="340" y="170" font-size="12" class="lab-blue">r = {{ round(refractDir.rDeg, 1) }}°</text>
        <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-text">光从空气斜射入水/玻璃：折射光线靠近法线，折射角小于入射角</text>
      </svg>
    </div>

    <div v-else-if="mode === 'dispersion'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="光的色散">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M300,36 L410,190 L190,190 Z" fill="none" class="lab-axis" stroke-width="3" />
        <line x1="60" y1="112" x2="285" y2="112" class="lab-text-stroke" stroke-width="4" marker-end="url(#p8o-axis)" />
        <text x="150" y="94" text-anchor="middle" font-size="12" class="lab-text">白光</text>
        <g :transform="`translate(${prismShift} 0)`">
          <line v-for="(c, i) in colors" :key="c" x1="330" y1="118" :x2="560" :y2="72 + i * 20" :stroke="c" stroke-width="3" />
        </g>
        <text x="560" y="54" text-anchor="middle" font-size="11" class="lab-red">红（偏折最小）</text>
        <text x="560" y="212" text-anchor="middle" font-size="11" class="lab-purple">紫（偏折最大）</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">白光不是单色光，由红橙黄绿蓝靛紫七种色光组成</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="反射与折射同时发生">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="0" y="140" width="640" height="90" class="lab-blue-fill" opacity="0.22" />
        <line x1="50" y1="140" x2="590" y2="140" class="lab-axis" stroke-width="3" />
        <line x1="320" y1="140" x2="320" y2="28" class="lab-muted" stroke-dasharray="6 4" stroke-width="2" />
        <text x="70" y="54" font-size="12" class="lab-muted">空气</text>
        <text x="70" y="190" font-size="12" class="lab-blue">水</text>
        <line :x1="refractBoth.inX" :y1="refractBoth.inY" x2="320" y2="140" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8o-amber)" />
        <line x1="320" y1="140" :x2="refractBoth.refX" :y2="refractBoth.refY" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8o-green)" />
        <line x1="320" y1="140" :x2="refractBoth.outX" :y2="refractBoth.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8o-blue)" />
        <text x="238" y="132" font-size="12" class="lab-amber">i = {{ incBoth }}°</text>
        <text x="350" y="132" font-size="12" class="lab-green">r反 = {{ incBoth }}°</text>
        <text x="336" y="174" font-size="12" class="lab-blue">r折 = {{ round(refractBoth.rDeg, 1) }}°</text>
        <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-text">光遇到两种介质界面时，反射和折射同时发生</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'light-straight'" class="sliders">
      <label>物体高度（cm）<input v-model.number="objectH" type="range" min="20" max="80" step="5" /></label>
    </div>
    <div v-else-if="mode === 'reflection'" class="sliders">
      <label>入射角 i（°）<input v-model.number="incReflect" type="range" min="5" max="75" step="5" /></label>
    </div>
    <div v-else-if="mode === 'plane-mirror'" class="sliders">
      <label>物到镜面距离 u（cm）<input v-model.number="objDist" type="range" min="30" max="150" step="5" /></label>
    </div>
    <div v-else-if="mode === 'refraction'" class="sliders">
      <label>入射角 i（°）<input v-model.number="incRefract" type="range" min="0" max="70" step="5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: medium === 'water' }" @click="medium = 'water'">空气→水</button>
        <button type="button" :class="{ on: medium === 'glass' }" @click="medium = 'glass'">空气→玻璃</button>
      </div>
    </div>
    <div v-else-if="mode === 'optics-topic'" class="sliders">
      <label>入射角 i（°）<input v-model.number="incBoth" type="range" min="5" max="70" step="5" /></label>
    </div>
  </div>
</template>
