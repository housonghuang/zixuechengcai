<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'work' | 'power' | 'energy' | 'energy-conversion' | 'work-energy-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'work')
const headTitle = computed(() => props.title || '功和机械能实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 功 */
const forceN = ref(20)
const distM = ref(4)
const workCase = ref<'same' | 'perp' | 'none'>('same')
const workJ = computed(() => (workCase.value === 'same' ? forceN.value * distM.value : 0))
const blockX = computed(() => 110 + 270 * (playing.value ? pingPong(t.value) : workCase.value === 'none' ? 0 : 0.5))

/* 功率 */
const powerW = ref(600)
const powerT = ref(10)
const powerVal = computed(() => powerW.value / powerT.value)

/* 动能和势能 */
const massE = ref(2)
const speedE = ref(5)
const heightE = ref(4)
const keIndex = computed(() => massE.value * speedE.value * speedE.value)
const peIndex = computed(() => massE.value * heightE.value * 10)
const keWidth = computed(() => Math.min(220, 10 + keIndex.value * 0.45))
const peWidth = computed(() => Math.min(220, 10 + peIndex.value * 0.8))

/* 机械能转化 */
const startH = ref(9)
const friction = ref(false)
const ballU = computed(() => (playing.value ? pingPong(t.value) : 0.5))
const ballH = computed(() => {
  const raw = friction.value ? Math.max(0.15, startH.value * (1 - 0.35 * ballU.value)) : startH.value * (1 - ballU.value)
  return raw
})
const ballX = computed(() => 100 + 420 * ballU.value)
const ballY = computed(() => 190 - ballH.value * 13)

/* 综合 P=Fv */
const carPowerKw = ref(60)
const carSpeed = ref(20)
const tractionF = computed(() => (carPowerKw.value * 1000) / carSpeed.value)
const carX = computed(() => 100 + 330 * (playing.value ? pingPong(t.value) : 0.35))

const readout = computed(() => {
  switch (mode.value) {
    case 'work':
      return workCase.value === 'same'
        ? `F = ${forceN.value} N，s = ${distM.value} m（沿力方向）：W = Fs = ${round(workJ.value, 0)} J`
        : workCase.value === 'perp'
          ? '力与移动距离垂直（如提水水平前进）：力不做功，W = 0 J'
          : '有力无距离（如推而未动、举着静止）：力不做功，W = 0 J'
    case 'power':
      return `做功 W = ${powerW.value} J，时间 t = ${powerT.value} s：P = W/t = ${round(powerVal.value, 1)} W = ${round(powerVal.value / 1000, 3)} kW`
    case 'energy':
      return `m = ${massE.value} kg，v = ${speedE.value} m/s，h = ${heightE.value} m：质量越大、速度越大，动能越大；质量越大、高度越高，重力势能越大`
    case 'energy-conversion':
      return `高度 h = ${round(ballH.value, 1)}：${friction.value ? '有摩擦和空气阻力，机械能总量减少（转化为内能）' : '不计阻力，动能和势能相互转化，机械能守恒'}；最高点重力势能最大，最低点动能最大`
    default:
      return `汽车功率 P = ${carPowerKw.value} kW = ${carPowerKw.value * 1000} W，速度 v = ${carSpeed.value} m/s：由 P = Fv 得牵引力 F = P/v = ${round(tractionF.value, 0)} N`
  }
})
</script>

<template>
  <div class="player p8b-lab work-energy-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bw-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bw-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bw-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bw-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察功与能的变化</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'work'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="做功的两个必要因素">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="170" x2="590" y2="170" class="lab-axis" stroke-width="3" />
        <rect :x="blockX" y="118" width="100" height="50" rx="9" class="lab-blue-fill" opacity="0.85" />
        <text :x="blockX + 50" y="148" text-anchor="middle" font-size="12" fill="#0b1220">物块</text>
        <template v-if="workCase !== 'none'">
          <line :x1="blockX + 100" y1="142" :x2="blockX + 100 + Math.min(120, forceN * 1.4)" y2="142" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bw-amber)" />
          <text :x="blockX + 108 + Math.min(120, forceN * 1.4)" y="132" font-size="12" class="lab-amber">{{ workCase === 'same' ? `F = ${forceN} N` : 'F 竖直向上' }}</text>
        </template>
        <line x1="80" y1="198" x2="540" y2="198" class="lab-green-stroke" stroke-dasharray="5 4" marker-end="url(#p8bw-green)" />
        <text x="310" y="220" text-anchor="middle" font-size="12" class="lab-text">W = Fs（F 与 s 同方向时做功；垂直或有力无距离时 W = 0）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'power'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="功率">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="90" y="70" width="420" height="34" rx="10" class="lab-panel-fill" stroke-width="2" />
        <rect x="94" y="74" :width="Math.min(412, (powerW / 2000) * 412)" height="26" rx="8" class="lab-blue-fill" />
        <text x="300" y="132" text-anchor="middle" font-size="14" class="lab-text">W = {{ powerW }} J，t = {{ powerT }} s</text>
        <text x="300" y="168" text-anchor="middle" font-size="17" class="lab-green">P = W/t = {{ round(powerVal, 1) }} W = {{ round(powerVal / 1000, 3) }} kW</text>
        <text x="320" y="210" text-anchor="middle" font-size="12" class="lab-muted">功率表示做功快慢；1 W = 1 J/s，1 kW = 10³ W</text>
      </svg>
    </div>

    <div v-else-if="mode === 'energy'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="动能和势能">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="190" x2="300" y2="190" class="lab-axis" stroke-width="3" />
        <rect x="120" :y="190 - heightE * 9 - 30" width="80" height="34" rx="8" class="lab-blue-fill" opacity="0.85" />
        <text x="160" :y="190 - heightE * 9 - 8" text-anchor="middle" font-size="11" fill="#0b1220">m = {{ massE }} kg</text>
        <line x1="160" :y1="190 - heightE * 9" x2="160" y2="190" class="lab-muted" stroke-dasharray="4 4" />
        <text x="160" y="212" text-anchor="middle" font-size="11" class="lab-muted">h = {{ heightE }} m</text>
        <line x1="420" y1="190" x2="540" y2="190" class="lab-axis" stroke-width="2" />
        <text x="380" y="78" font-size="12" class="lab-amber">动能（m、v 越大越大）</text>
        <rect x="380" y="88" width="220" height="22" rx="8" class="lab-panel-fill" />
        <rect x="380" y="88" :width="keWidth" height="22" rx="8" class="lab-green-fill" />
        <text x="380" y="144" font-size="12" class="lab-blue">重力势能（m、h 越大越大）</text>
        <rect x="380" y="154" width="220" height="22" rx="8" class="lab-panel-fill" />
        <rect x="380" y="154" :width="peWidth" height="22" rx="8" class="lab-blue-fill" />
        <text x="320" y="222" text-anchor="middle" font-size="11" class="lab-muted">探究动能：小球从斜面不同高度由静止滚下，木块被推动距离反映动能大小</text>
      </svg>
    </div>

    <div v-else-if="mode === 'energy-conversion'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="机械能转化">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M60,190 Q180,42 330,110 Q470,176 590,190" fill="none" class="lab-axis" stroke-width="6" />
        <circle :cx="ballX" :cy="ballY" r="15" class="lab-amber-fill" />
        <line :x1="ballX" :y1="ballY" x2="ballX" y2="190" class="lab-muted" stroke-dasharray="4 4" />
        <text x="150" y="64" font-size="12" class="lab-green">最高点：重力势能最大</text>
        <text x="330" y="150" font-size="12" class="lab-amber">最低点：动能最大</text>
        <text x="480" y="64" font-size="12" class="lab-blue">{{ friction ? '有阻力：机械能减少' : '无阻力：机械能守恒' }}</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">动能和势能可以相互转化；实际有摩擦时部分机械能转化为内能</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="汽车功率与牵引力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="40" y1="176" x2="600" y2="176" class="lab-axis" stroke-width="4" />
        <g :transform="`translate(${carX} 0)`">
          <rect x="0" y="124" width="110" height="36" rx="12" class="lab-blue-fill" />
          <path d="M24,124 L40,100 L82,100 L96,124 Z" class="lab-blue-fill" opacity="0.82" />
          <circle cx="26" cy="160" r="11" class="lab-panel-fill" stroke-width="3" />
          <circle cx="86" cy="160" r="11" class="lab-panel-fill" stroke-width="3" />
          <line x1="110" y1="142" x2="150" y2="142" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bw-amber)" />
          <text x="156" y="146" font-size="11" class="lab-amber">F = {{ round(tractionF, 0) }} N</text>
        </g>
        <text x="320" y="54" text-anchor="middle" font-size="13" class="lab-text">P = {{ carPowerKw }} kW，v = {{ carSpeed }} m/s</text>
        <text x="320" y="82" text-anchor="middle" font-size="13" class="lab-green">P = Fv → F = P/v = {{ round(tractionF, 0) }} N</text>
        <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-muted">功率一定时，速度越大牵引力越小；速度一定时，功率越大牵引力越大</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'work'" class="sliders">
      <label>力 F（N）<input v-model.number="forceN" type="range" min="5" max="100" step="5" /></label>
      <label>沿力方向移动距离 s（m）<input v-model.number="distM" type="range" min="1" max="10" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: workCase === 'same' }" @click="workCase = 'same'">力与距离同向</button>
        <button type="button" :class="{ on: workCase === 'perp' }" @click="workCase = 'perp'">力与距离垂直</button>
        <button type="button" :class="{ on: workCase === 'none' }" @click="workCase = 'none'">有力无距离</button>
      </div>
    </div>
    <div v-else-if="mode === 'power'" class="sliders">
      <label>功 W（J）<input v-model.number="powerW" type="range" min="50" max="2000" step="50" /></label>
      <label>时间 t（s）<input v-model.number="powerT" type="range" min="1" max="60" step="1" /></label>
    </div>
    <div v-else-if="mode === 'energy'" class="sliders">
      <label>质量 m（kg）<input v-model.number="massE" type="range" min="0.5" max="5" step="0.5" /></label>
      <label>速度 v（m/s）<input v-model.number="speedE" type="range" min="0" max="10" step="0.5" /></label>
      <label>高度 h（m）<input v-model.number="heightE" type="range" min="0" max="10" step="0.5" /></label>
    </div>
    <div v-else-if="mode === 'energy-conversion'" class="sliders">
      <label>起始高度（m）<input v-model.number="startH" type="range" min="2" max="10" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: !friction }" @click="friction = false">不计阻力（机械能守恒）</button>
        <button type="button" :class="{ on: friction }" @click="friction = true">有摩擦和空气阻力</button>
      </div>
    </div>
    <div v-else class="sliders">
      <label>功率 P（kW）<input v-model.number="carPowerKw" type="range" min="10" max="100" step="5" /></label>
      <label>速度 v（m/s）<input v-model.number="carSpeed" type="range" min="5" max="40" step="1" /></label>
    </div>
  </div>
</template>
