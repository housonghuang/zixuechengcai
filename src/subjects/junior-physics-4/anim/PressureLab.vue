<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'pressure' | 'liquid-pressure' | 'atmosphere' | 'fluid-pressure' | 'pressure-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'pressure')
const headTitle = computed(() => props.title || '压强实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 固体压强 */
const forceN = ref(120)
const areaCm2 = ref(80)
const pressurePa = computed(() => forceN.value / (areaCm2.value * 1e-4))
const sink = computed(() => Math.min(34, 6 + pressurePa.value / 180))

/* 液体压强 */
const depth = ref(0.5)
const liquid = ref<'water' | 'salt' | 'alcohol'>('water')
const liquidRho = computed(() => (liquid.value === 'water' ? 1.0 : liquid.value === 'salt' ? 1.1 : 0.8) * 1000)
const liquidPa = computed(() => liquidRho.value * 10 * depth.value)

/* 大气压 */
const tiltDeg = ref(0)
const tiltShown = computed(() => (playing.value ? 42 * pingPong(t.value) : tiltDeg.value))

/* 流体压强 */
const flowSpeed = ref(5)
const flowShown = computed(() => (playing.value ? 0.5 + 9.5 * pingPong(t.value) : flowSpeed.value))
const lift = computed(() => Math.min(90, 12 + flowShown.value * 8))

/* 综合：容器底压力 */
const shape = ref<'straight' | 'wide' | 'narrow'>('straight')
const topicH = ref(0.5)
const baseAreaCm2 = ref(80)
const topicP = computed(() => 1000 * 10 * topicH.value)
const topicF = computed(() => topicP.value * baseAreaCm2.value * 1e-4)
const relation = computed(() => {
  if (shape.value === 'straight') return 'F底 = G液（直柱形容器）'
  if (shape.value === 'wide') return 'F底 < G液（口大底小，容器壁承担部分液体重力）'
  return 'F底 > G液（口小底大，侧壁对液体有向下的压力）'
})

const readout = computed(() => {
  switch (mode.value) {
    case 'pressure':
      return `F = ${forceN.value} N，S = ${areaCm2.value} cm² = ${round(areaCm2.value * 1e-4, 4)} m²，p = F/S = ${round(pressurePa.value, 0)} Pa（${round(pressurePa.value / 1000, 1)} kPa）`
    case 'liquid-pressure':
      return `液体密度 ρ = ${liquidRho.value} kg/m³，深度 h = ${depth.value} m：p = ρgh = ${round(liquidPa.value, 0)} Pa；同一深度各方向压强相等，深度越深压强越大`
    case 'atmosphere':
      return `托里拆利实验：玻璃管倾斜 ${round(tiltShown.value, 0)}°，管内外水银面的竖直高度差仍为 760 mm，p₀ = 1.013×10⁵ Pa；玻璃管粗细、倾斜、上提下压（管口不离开水银面）都不影响竖直高度`
    case 'fluid-pressure':
      return `气流速度 v = ${round(flowShown.value, 1)} m/s：流速越大，压强越小；机翼上方流速大、压强小，下方流速小、压强大，产生向上的升力`
    default:
      return `h = ${topicH.value} m，S = ${baseAreaCm2.value} cm²：p = ρgh = ${round(topicP.value, 0)} Pa，F底 = pS = ${round(topicF.value, 1)} N；${relation.value}`
  }
})
</script>

<template>
  <div class="player p8b-lab pressure-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bp-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bp-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bp-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bp-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察压强变化</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'pressure'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="压力作用效果与压强">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="60" y1="188" x2="580" y2="188" class="lab-axis" stroke-width="3" />
        <rect x="150" y="72" width="150" height="64" rx="8" class="lab-blue-fill" opacity="0.85" />
        <text x="225" y="110" text-anchor="middle" font-size="13" fill="#0b1220">F = {{ forceN }} N</text>
        <line x1="225" y1="42" x2="225" y2="70" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bp-amber)" />
        <rect x="150" y="136" width="150" :height="16 + sink" rx="8" class="lab-amber-fill" opacity="0.55" />
        <text x="225" y="220" text-anchor="middle" font-size="11" class="lab-muted">受力面积 S = {{ areaCm2 }} cm²</text>
        <text x="450" y="94" text-anchor="middle" font-size="15" class="lab-green">p = F/S</text>
        <text x="450" y="130" text-anchor="middle" font-size="16" class="lab-amber">= {{ round(pressurePa, 0) }} Pa</text>
        <text x="450" y="166" text-anchor="middle" font-size="12" class="lab-muted">海绵凹陷越深，压力作用效果越明显</text>
        <text x="320" y="42" text-anchor="middle" font-size="12" class="lab-text">探究压力作用效果：控制变量法 + 转换法（海绵凹陷程度）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'liquid-pressure'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="液体压强">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="150" y="40" width="220" height="156" rx="6" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="154" :y="196 - depth * 130" width="212" :height="depth * 130" rx="4" class="lab-blue-fill" opacity="0.32" />
        <line x1="120" :y1="196 - depth * 130" x2="380" :y2="196 - depth * 130" class="lab-muted" stroke-dasharray="5 4" />
        <circle cx="260" :cy="196 - depth * 130 + 26" r="9" class="lab-amber-fill" />
        <line x1="260" :y1="196 - depth * 130 + 26" x2="340" :y2="196 - depth * 130 + 26" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bp-green)" />
        <line x1="260" :y1="196 - depth * 130 + 26" x2="180" :y2="196 - depth * 130 + 26" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bp-green)" />
        <line x1="260" :y1="196 - depth * 130 + 26" x2="260" :y2="196 - depth * 130 + 86" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bp-green)" />
        <text x="460" y="76" font-size="14" class="lab-text">p = ρgh</text>
        <text x="460" y="108" font-size="13" class="lab-amber">ρ = {{ liquidRho }} kg/m³</text>
        <text x="460" y="138" font-size="13" class="lab-blue">h = {{ depth }} m</text>
        <text x="460" y="172" font-size="15" class="lab-green">p = {{ round(liquidPa, 0) }} Pa</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">h 是该点到自由液面的竖直深度；同一深度各方向压强相等</text>
      </svg>
    </div>

    <div v-else-if="mode === 'atmosphere'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="托里拆利实验">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="80" y="174" width="360" height="34" rx="6" fill="none" class="lab-amber-stroke" stroke-width="3" />
        <rect x="84" y="178" width="352" height="26" class="lab-amber-fill" opacity="0.55" />
        <g :transform="`rotate(${tiltShown} 260 176)`">
          <line x1="260" y1="176" x2="260" y2="34" class="lab-blue-stroke" stroke-width="10" stroke-linecap="round" />
          <line x1="260" y1="176" x2="260" y2="86" class="lab-amber-stroke" stroke-width="6" />
        </g>
        <line x1="480" y1="54" x2="480" y2="176" class="lab-red-stroke" stroke-dasharray="5 4" />
        <line x1="490" y1="54" x2="510" y2="54" class="lab-red-stroke" />
        <line x1="490" y1="176" x2="510" y2="176" class="lab-red-stroke" />
        <text x="530" y="118" font-size="13" class="lab-red">760 mm</text>
        <text x="500" y="70" font-size="11" class="lab-muted">管顶真空</text>
        <text x="320" y="44" font-size="12" class="lab-text">标准大气压 p₀ = 760 mmHg = 1.013×10⁵ Pa ≈ 10.34 m 水柱</text>
        <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-amber">玻璃管倾斜 {{ round(tiltShown, 0) }}°，竖直高度差不变</text>
      </svg>
    </div>

    <div v-else-if="mode === 'fluid-pressure'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="流体压强与流速">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M110,140 Q230,70 330,96 Q430,122 540,92 Q430,154 330,132 Q230,112 110,140 Z" class="lab-blue-fill" opacity="0.72" />
        <g class="lab-green-stroke" stroke-width="2" fill="none">
          <path d="M50,90 Q240,42 450,76 T600,66" />
          <path d="M50,108 Q240,60 450,94 T600,84" />
          <path d="M50,148 Q240,160 450,132 T600,126" />
          <path d="M50,168 Q240,178 450,150 T600,146" />
        </g>
        <line x1="320" y1="128" x2="320" :y2="128 - lift" class="lab-amber-stroke" stroke-width="5" marker-end="url(#p8bp-amber)" />
        <text x="336" y="96" font-size="13" class="lab-amber">升力</text>
        <text x="280" y="62" font-size="12" class="lab-green">上方流速大、压强小</text>
        <text x="270" y="198" font-size="12" class="lab-blue">下方流速小、压强大</text>
        <text x="320" y="224" text-anchor="middle" font-size="12" class="lab-text">流速 v = {{ round(flowShown, 1) }} m/s：流速越大的位置压强越小</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="容器底压力与液体重力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <template v-if="shape === 'straight'">
          <path d="M210,54 L210,186 L430,186 L430,54" fill="none" class="lab-blue-stroke" stroke-width="3" />
        </template>
        <template v-else-if="shape === 'wide'">
          <path d="M170,54 L230,186 L410,186 L470,54" fill="none" class="lab-blue-stroke" stroke-width="3" />
        </template>
        <template v-else>
          <path d="M230,54 L170,186 L470,186 L410,54" fill="none" class="lab-blue-stroke" stroke-width="3" />
        </template>
        <rect x="212" :y="186 - topicH * 110" :width="shape === 'straight' ? 216 : 150" :height="topicH * 110" class="lab-blue-fill" opacity="0.3" />
        <line x1="470" y1="60" x2="470" y2="184" class="lab-red-stroke" stroke-dasharray="5 4" />
        <text x="498" y="96" font-size="12" class="lab-red">h = {{ topicH }} m</text>
        <text x="320" y="38" text-anchor="middle" font-size="12" class="lab-text">p = ρgh = {{ round(topicP, 0) }} Pa　F底 = pS = {{ round(topicF, 1) }} N</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-amber">{{ relation }}</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'pressure'" class="sliders">
      <label>压力 F（N）<input v-model.number="forceN" type="range" min="10" max="500" step="10" /></label>
      <label>受力面积 S（cm²）<input v-model.number="areaCm2" type="range" min="10" max="500" step="10" /></label>
    </div>
    <div v-else-if="mode === 'liquid-pressure'" class="sliders">
      <label>深度 h（m）<input v-model.number="depth" type="range" min="0.1" max="1.5" step="0.05" /></label>
      <div class="picks">
        <button type="button" :class="{ on: liquid === 'water' }" @click="liquid = 'water'">水 1.0×10³</button>
        <button type="button" :class="{ on: liquid === 'salt' }" @click="liquid = 'salt'">盐水 1.1×10³</button>
        <button type="button" :class="{ on: liquid === 'alcohol' }" @click="liquid = 'alcohol'">酒精 0.8×10³</button>
      </div>
    </div>
    <div v-else-if="mode === 'atmosphere'" class="sliders">
      <label>玻璃管倾斜角（°）<input v-model.number="tiltDeg" type="range" min="0" max="45" step="1" /></label>
    </div>
    <div v-else-if="mode === 'fluid-pressure'" class="sliders">
      <label>流速 v（m/s）<input v-model.number="flowSpeed" type="range" min="0.5" max="10" step="0.5" /></label>
    </div>
    <div v-else class="sliders">
      <label>深度 h（m）<input v-model.number="topicH" type="range" min="0.1" max="1" step="0.05" /></label>
      <label>底面积 S（cm²）<input v-model.number="baseAreaCm2" type="range" min="20" max="200" step="10" /></label>
      <div class="picks">
        <button type="button" :class="{ on: shape === 'straight' }" @click="shape = 'straight'">直柱形容器</button>
        <button type="button" :class="{ on: shape === 'wide' }" @click="shape = 'wide'">口大底小</button>
        <button type="button" :class="{ on: shape === 'narrow' }" @click="shape = 'narrow'">口小底大</button>
      </div>
    </div>
  </div>
</template>
