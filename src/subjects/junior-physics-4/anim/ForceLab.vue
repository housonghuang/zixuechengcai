<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'force' | 'elastic' | 'gravity' | 'force-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'force')
const headTitle = computed(() => props.title || '力的实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 力 */
const forceN = ref(8)
const effect = ref<'shape' | 'motion'>('motion')
const forceShown = computed(() => (playing.value ? 2 + 18 * pingPong(t.value) : forceN.value))
const arrowLen = computed(() => 40 + forceShown.value * 9)
const squish = computed(() => Math.min(34, forceShown.value * 2.4))

/* 弹力 */
const pullN = ref(4)
const pullShown = computed(() => (playing.value ? 0.5 + 7.5 * pingPong(t.value) : pullN.value))
const springBase = 10
const stretch = computed(() => 0.5 * pullShown.value)
const springLen = computed(() => springBase + stretch.value)

/* 重力 */
const massKg = ref(5)
const gValue = ref(9.8)
const massShown = computed(() => (playing.value ? 1 + 19 * pingPong(t.value) : massKg.value))
const gravityN = computed(() => massShown.value * gValue.value)
const gArrow = computed(() => 30 + Math.min(90, gravityN.value * 1.6))

/* 综合 */
const scene = ref<'horizontal' | 'incline'>('horizontal')
const massTopic = ref(4)
const gravityTopic = computed(() => massTopic.value * 10)
const supportRatio = computed(() => (scene.value === 'horizontal' ? 1 : 0.82))
const supportN = computed(() => gravityTopic.value * supportRatio.value)

const readout = computed(() => {
  switch (mode.value) {
    case 'force':
      return `力 F = ${round(forceShown.value, 1)} N：力的大小、方向、作用点都会影响力的作用效果；${effect.value === 'motion' ? '力使物体由静止变为运动，运动状态改变' : '力使物体发生形变，形状改变'}`
    case 'elastic':
      return `拉力 F = ${round(pullShown.value, 1)} N，伸长量 ΔL = ${round(stretch.value, 1)} cm，弹簧长度 L = ${round(springLen.value, 1)} cm（弹性限度内 ΔL 与 F 成正比）`
    case 'gravity':
      return `质量 m = ${round(massShown.value, 1)} kg，g = ${gValue.value} N/kg，重力 G = mg = ${round(gravityN.value, 1)} N，方向竖直向下`
    case 'force-topic':
      return scene.value === 'horizontal'
        ? `水平面静止：G = ${gravityTopic.value} N，支持力 N = ${round(supportN.value, 1)} N，压力 F压 = N = ${round(supportN.value, 1)} N；G 与 N 是平衡力，N 与 F压 是相互作用力`
        : `斜面静止：G = ${gravityTopic.value} N 竖直向下，支持力 N 垂直于斜面向上且 N < G（本模型约 ${round(supportN.value, 1)} N）；压力垂直于斜面向下`
    default:
      return ''
  }
})
</script>

<template>
  <div class="player p8b-lab force-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bl-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bl-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bl-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bl-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察力的变化</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'force'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="力的作用效果">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="3" />
        <template v-if="effect === 'motion'">
          <rect x="220" y="120" width="120" height="46" rx="10" class="lab-blue-fill" opacity="0.85" />
          <text x="280" y="149" text-anchor="middle" font-size="13" fill="#0b1220">物体</text>
          <line x1="340" y1="142" :x2="340 + arrowLen" y2="142" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bl-amber)" />
          <text :x="346 + arrowLen" y="132" font-size="13" class="lab-amber">F = {{ round(forceShown, 1) }} N</text>
          <text x="320" y="208" text-anchor="middle" font-size="12" class="lab-text">力使物体运动状态改变（速度大小或方向变化）</text>
        </template>
        <template v-else>
          <ellipse cx="320" cy="126" :rx="58 + squish" :ry="46 - squish * 0.45" class="lab-blue-fill" opacity="0.82" />
          <line x1="250" y1="80" x2="250" :y2="80 + arrowLen * 0.7" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bl-amber)" />
          <text x="264" y="70" font-size="13" class="lab-amber">F = {{ round(forceShown, 1) }} N</text>
          <text x="320" y="208" text-anchor="middle" font-size="12" class="lab-text">力使物体发生形变：力越大，形变程度越明显</text>
        </template>
      </svg>
    </div>

    <div v-else-if="mode === 'elastic'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="弹簧伸长量与拉力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="250" y1="34" x2="250" y2="48" class="lab-axis" stroke-width="3" />
        <rect x="214" y="26" width="72" height="10" rx="4" class="lab-muted-fill" />
        <path :d="`M250,36 L250,${60 + stretch * 12}`" class="lab-amber-stroke" stroke-width="4" />
        <path :d="`M230,${60 + stretch * 12} L270,${60 + stretch * 12}`" class="lab-amber-stroke" stroke-width="5" />
        <rect x="230" :y="60 + stretch * 12" width="40" height="26" rx="5" class="lab-blue-fill" />
        <text x="250" :y="78 + stretch * 12" text-anchor="middle" font-size="11" fill="#0b1220">G</text>
        <line x1="250" :y1="86 + stretch * 12" :y2="128 + stretch * 12" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bl-green)" />
        <text x="360" y="70" font-size="13" class="lab-text">原长 L₀ = 10 cm</text>
        <text x="360" y="102" font-size="13" class="lab-amber">拉力 F = {{ round(pullShown, 1) }} N</text>
        <text x="360" y="134" font-size="13" class="lab-green">伸长量 ΔL = {{ round(stretch, 1) }} cm</text>
        <text x="360" y="166" font-size="13" class="lab-blue">弹簧长度 L = {{ round(springLen, 1) }} cm</text>
        <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">弹性限度内：ΔL/F = 0.5 cm/N 为定值，ΔL 与 F 成正比</text>
      </svg>
    </div>

    <div v-else-if="mode === 'gravity'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="重力与质量">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="70" y1="190" x2="320" y2="190" class="lab-axis" stroke-width="3" />
        <rect x="150" y="112" width="110" height="56" rx="10" class="lab-blue-fill" opacity="0.85" />
        <text x="205" y="145" text-anchor="middle" font-size="13" fill="#0b1220">m = {{ round(massShown, 1) }} kg</text>
        <circle cx="205" cy="140" r="5" class="lab-amber-fill" />
        <line x1="205" y1="140" x2="205" :y2="140 + gArrow" class="lab-red-stroke" stroke-width="4" marker-end="url(#p8bl-red)" />
        <text x="220" :y="150 + gArrow" font-size="13" class="lab-red">G = {{ round(gravityN, 1) }} N</text>
        <line x1="380" y1="180" x2="590" y2="180" class="lab-axis" stroke-width="2" />
        <line x1="380" y1="180" x2="380" y2="44" class="lab-axis" stroke-width="2" />
        <text x="570" y="206" font-size="11" class="lab-muted">m/kg</text>
        <text x="352" y="50" font-size="11" class="lab-muted">G/N</text>
        <line x1="380" y1="180" x2="560" y2="62" class="lab-blue-stroke" stroke-width="3" />
        <circle :cx="380 + (massShown / 20) * 180" :cy="180 - (gravityN / (20 * gValue)) * 118" r="6" class="lab-amber-fill" />
        <text x="472" y="44" font-size="12" class="lab-blue">G-m 图像：过原点倾斜直线，斜率 g = {{ gValue }} N/kg</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="水平面与斜面受力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <template v-if="scene === 'horizontal'">
          <line x1="60" y1="172" x2="580" y2="172" class="lab-axis" stroke-width="4" />
          <rect x="250" y="112" width="130" height="60" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="315" y="148" text-anchor="middle" font-size="13" fill="#0b1220">m = {{ massTopic }} kg</text>
          <line x1="315" y1="112" x2="315" y2="44" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bl-green)" />
          <text x="330" y="58" font-size="12" class="lab-green">N = {{ round(supportN, 1) }} N</text>
          <line x1="270" y1="172" x2="270" y2="220" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bl-red)" />
          <text x="220" y="208" font-size="12" class="lab-red">G = {{ gravityTopic }} N</text>
          <line x1="360" y1="172" x2="360" y2="220" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bl-amber)" />
          <text x="376" y="208" font-size="12" class="lab-amber">F压 = {{ round(supportN, 1) }} N</text>
          <text x="320" y="36" text-anchor="middle" font-size="12" class="lab-muted">G 与 N 同体 → 平衡力；N 与 F压 异体 → 相互作用力</text>
        </template>
        <template v-else>
          <path d="M80,186 L560,186 L560,74 Z" fill="none" class="lab-axis" stroke-width="3" />
          <rect x="330" y="132" width="90" height="38" rx="8" class="lab-blue-fill" opacity="0.85" transform="rotate(-21 330 132)" />
          <line x1="370" y1="150" x2="370" y2="220" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bl-red)" />
          <text x="384" y="212" font-size="12" class="lab-red">G 竖直向下</text>
          <line x1="398" y1="138" x2="440" y2="94" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bl-green)" />
          <text x="430" y="84" font-size="12" class="lab-green">N 垂直于斜面向上</text>
          <line x1="330" y1="156" x2="288" y2="200" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bl-amber)" />
          <text x="210" y="212" font-size="12" class="lab-amber">F压 垂直于斜面向下</text>
          <text x="320" y="38" text-anchor="middle" font-size="12" class="lab-muted">斜面上：N < G，重力方向仍竖直向下</text>
        </template>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'force'" class="sliders">
      <label>力的大小 F（N）<input v-model.number="forceN" type="range" min="1" max="20" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: effect === 'motion' }" @click="effect = 'motion'">改变运动状态</button>
        <button type="button" :class="{ on: effect === 'shape' }" @click="effect = 'shape'">改变形状</button>
      </div>
    </div>
    <div v-else-if="mode === 'elastic'" class="sliders">
      <label>拉力 F（N）<input v-model.number="pullN" type="range" min="0.5" max="8" step="0.5" /></label>
    </div>
    <div v-else-if="mode === 'gravity'" class="sliders">
      <label>质量 m（kg）<input v-model.number="massKg" type="range" min="1" max="20" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: gValue === 9.8 }" @click="gValue = 9.8">g = 9.8 N/kg</button>
        <button type="button" :class="{ on: gValue === 10 }" @click="gValue = 10">g = 10 N/kg</button>
      </div>
    </div>
    <div v-else class="sliders">
      <label>质量 m（kg）<input v-model.number="massTopic" type="range" min="1" max="10" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: scene === 'horizontal' }" @click="scene = 'horizontal'">水平面</button>
        <button type="button" :class="{ on: scene === 'incline' }" @click="scene = 'incline'">斜面</button>
      </div>
    </div>
  </div>
</template>
