<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { round, useLabLoop } from './useLabLoop'

type Mode = 'temperature' | 'melting' | 'vaporization' | 'sublimation' | 'thermal-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'temperature')
const headTitle = computed(() => props.title || '物态变化实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 温度 */
const temp = ref(25)
const tempShown = computed(() => (playing.value ? -10 + 100 * t.value : temp.value))
const liquidTop = computed(() => 190 - ((tempShown.value + 20) / 140) * 140)

/* 熔化 */
const meltKind = ref<'crystal' | 'noncrystal'>('crystal')
const meltTime = ref(8)
const meltT = computed(() => (playing.value ? 12 * t.value : meltTime.value))
const meltTemp = computed(() => {
  const x = meltT.value
  if (meltKind.value === 'crystal') {
    if (x <= 6) return 30 + 3 * x
    if (x <= 10) return 48
    return 48 + 4 * (x - 10)
  }
  return 30 + 5.2 * x
})
const meltState = computed(() => {
  if (meltKind.value === 'noncrystal') return meltTemp.value < 70 ? '变软、变稀（无固定熔点）' : '逐渐变为液体'
  if (meltT.value < 6) return '固态（吸热升温）'
  if (meltT.value <= 10) return '固液共存（继续吸热，温度 48 ℃ 不变）'
  return '液态（吸热升温）'
})
const meltPoints = computed(() => {
  const arr: string[] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * 12
    let y: number
    if (meltKind.value === 'crystal') {
      y = x <= 6 ? 30 + 3 * x : x <= 10 ? 48 : 48 + 4 * (x - 10)
    } else {
      y = 30 + 5.2 * x
    }
    const px = 90 + (x / 12) * 440
    const py = 190 - ((y - 20) / 90) * 150
    arr.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return arr.join(' ')
})
const meltDot = computed(() => {
  const x = meltT.value
  const px = 90 + (x / 12) * 440
  const py = 190 - ((meltTemp.value - 20) / 90) * 150
  return { px, py }
})

/* 汽化 */
const boilTime = ref(7)
const boilT = computed(() => (playing.value ? 10 * t.value : boilTime.value))
const boilTemp = computed(() => (boilT.value <= 6 ? 20 + (80 / 6) * boilT.value : 100))
const boiling = computed(() => boilT.value >= 6)
const bubbles = computed(() =>
  Array.from({ length: 6 }, (_, i) => {
    const phase = ((t.value * 0.9 + i / 6) % 1 + 1) % 1
    const baseY = 190 - phase * 92
    const r = boiling.value ? 4 + phase * 9 : 9 - phase * 5
    return { cx: 276 + (i % 2 === 0 ? -18 : 18) * (0.4 + phase), cy: baseY, r, opacity: 0.85 - phase * 0.35 }
  })
)

/* 升华凝华 */
const subMode = ref<'heat' | 'cool'>('heat')
const subMix = computed(() => (playing.value ? (t.value < 0.5 ? t.value * 2 : (1 - t.value) * 2) : 0.55))
const iodineGas = computed(() => (subMode.value === 'heat' ? subMix.value : 1 - subMix.value))

/* 六种物态变化 */
const changes = [
  { name: '熔化', from: '固态', to: '液态', heat: '吸热' },
  { name: '凝固', from: '液态', to: '固态', heat: '放热' },
  { name: '汽化', from: '液态', to: '气态', heat: '吸热' },
  { name: '液化', from: '气态', to: '液态', heat: '放热' },
  { name: '升华', from: '固态', to: '气态', heat: '吸热' },
  { name: '凝华', from: '气态', to: '固态', heat: '放热' }
]
const changeIdx = ref(0)
const changeShown = computed(() => (playing.value ? Math.min(5, Math.floor(t.value * 6)) : changeIdx.value))
const activeChange = computed(() => changes[changeShown.value])

const readout = computed(() => {
  switch (mode.value) {
    case 'temperature':
      return `温度计读数：${round(tempShown.value, 1)} ℃（分度值 1 ℃，估读到 0.1 ℃）`
    case 'melting':
      return `t = ${round(meltT.value, 1)} min，温度 ${round(meltTemp.value, 1)} ℃：${meltState.value}`
    case 'vaporization':
      return `t = ${round(boilT.value, 1)} min，温度 ${round(boilTemp.value, 1)} ℃：${boiling.value ? '沸腾时（继续吸热，温度不变，气泡上升变大）' : '沸腾前（吸热升温，气泡上升变小）'}`
    case 'sublimation':
      return subMode.value === 'heat' ? '加热：碘由固态直接变为气态（升华，吸热）' : '冷却：碘蒸气直接变为固态（凝华，放热）'
    default:
      return `${activeChange.value.from} → ${activeChange.value.to}：${activeChange.value.name}（${activeChange.value.heat}）`
  }
})
</script>

<template>
  <div class="player p8-lab thermal-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8l-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8l-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察温度与状态变化</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'temperature'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="温度计读数">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="270" y="26" width="34" height="160" rx="17" class="lab-panel-fill" stroke-width="3" />
        <circle cx="287" cy="196" r="22" class="lab-panel-fill" stroke-width="3" />
        <rect :x="278" :y="liquidTop" width="18" :height="186 - liquidTop" rx="9" class="lab-red-fill" />
        <circle cx="287" cy="198" r="15" class="lab-red-fill" />
        <g class="lab-muted" font-size="11">
          <text v-for="v in [-10, 0, 20, 40, 60, 80, 100, 110]" :key="v" x="322" :y="190 - ((v + 20) / 140) * 140 + 4">{{ v }} ℃</text>
        </g>
        <text x="480" y="104" text-anchor="middle" font-size="28" class="lab-red">{{ round(tempShown, 1) }} ℃</text>
        <text x="480" y="140" text-anchor="middle" font-size="12" class="lab-muted">读数时玻璃泡留在液体中，视线与液柱上表面相平</text>
        <text x="480" y="168" text-anchor="middle" font-size="12" class="lab-text">体温计量程 35~42 ℃，分度值 0.1 ℃，有缩口</text>
        <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-green">温度计原理：液体热胀冷缩</text>
      </svg>
    </div>

    <div v-else-if="mode === 'melting'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="熔化图像">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="80" y1="196" x2="570" y2="196" class="lab-axis" stroke-width="2" />
        <line x1="80" y1="196" x2="80" y2="38" class="lab-axis" stroke-width="2" />
        <text x="552" y="220" font-size="11" class="lab-muted">t/min</text>
        <text x="40" y="44" font-size="11" class="lab-muted">T/℃</text>
        <line x1="80" y1="144" x2="570" y2="144" class="lab-muted" stroke-dasharray="4 4" />
        <text x="44" y="148" font-size="11" class="lab-muted">48</text>
        <polyline :points="meltPoints" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <circle :cx="meltDot.px" :cy="meltDot.py" r="7" class="lab-amber-fill" />
        <text x="450" y="58" font-size="12" class="lab-amber">{{ meltKind === 'crystal' ? '晶体（海波）：有固定熔点' : '非晶体（石蜡）：无固定熔点' }}</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">晶体熔化条件：达到熔点 + 继续吸热；图像有水平段</text>
      </svg>
    </div>

    <div v-else-if="mode === 'vaporization'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="水的沸腾">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="240" y="96" width="140" height="104" rx="8" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <rect x="244" y="128" width="132" height="68" rx="5" class="lab-blue-fill" opacity="0.28" />
        <circle v-for="(b, i) in bubbles" :key="i" :cx="b.cx" :cy="b.cy" :r="b.r" class="lab-amber-fill" :opacity="b.opacity" />
        <line x1="270" y1="96" x2="270" y2="54" class="lab-muted" stroke-width="3" />
        <circle cx="270" cy="50" r="7" class="lab-red-fill" />
        <text x="430" y="70" font-size="13" class="lab-amber">{{ boiling ? '沸腾时：气泡上升变大' : '沸腾前：气泡上升变小' }}</text>
        <text x="430" y="100" font-size="13" class="lab-text">温度 {{ round(boilTemp, 1) }} ℃</text>
        <text x="430" y="130" font-size="12" class="lab-muted">{{ boiling ? '继续吸热，温度保持 100 ℃ 不变' : '吸热升温，尚未达到沸点' }}</text>
        <text x="430" y="160" font-size="12" class="lab-green">沸腾条件：达到沸点 + 继续吸热</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">气泡变化是判断沸腾前/沸腾时的重要依据</text>
      </svg>
    </div>

    <div v-else-if="mode === 'sublimation'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="碘升华和凝华">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M220,44 Q220,28 236,28 L404,28 Q420,28 420,44 L420,178 Q420,196 402,196 L238,196 Q220,196 220,178 Z" fill="none" class="lab-blue-stroke" stroke-width="4" />
        <rect x="232" y="44" width="176" height="140" rx="10" class="lab-panel-fill" />
        <rect x="238" y="176" width="164" height="28" rx="6" class="lab-purple-fill" :opacity="0.85 - iodineGas * 0.75" />
        <circle v-for="i in 9" :key="i" :cx="260 + (i % 3) * 52" :cy="74 + Math.floor((i - 1) / 3) * 28" :r="5" class="lab-purple-fill" :opacity="iodineGas * 0.9" />
        <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-purple">碘蒸气遇冷直接变回固态碘颗粒（凝华）</text>
        <text x="490" y="96" text-anchor="middle" font-size="13" class="lab-text">{{ subMode === 'heat' ? '热水加热：升华吸热' : '冷水冷却：凝华放热' }}</text>
        <text x="490" y="126" text-anchor="middle" font-size="12" class="lab-muted">固态碘 → 气态碘：升华</text>
        <text x="490" y="152" text-anchor="middle" font-size="12" class="lab-muted">气态碘 → 固态碘：凝华</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="六种物态变化">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <circle cx="150" cy="112" r="46" class="lab-blue-fill" opacity="0.75" />
        <circle cx="490" cy="112" r="46" class="lab-green-fill" opacity="0.75" />
        <circle cx="320" cy="58" r="46" class="lab-amber-fill" opacity="0.75" />
        <text x="150" y="118" text-anchor="middle" font-size="16" fill="#0b1220">固态</text>
        <text x="490" y="118" text-anchor="middle" font-size="16" fill="#0b1220">液态</text>
        <text x="320" y="64" text-anchor="middle" font-size="16" fill="#0b1220">气态</text>
        <g class="lab-text" font-size="12">
          <text x="190" y="166" :class="activeChange.name === '熔化' ? 'lab-amber' : 'lab-muted'">熔化（吸热）</text>
          <text x="450" y="166" :class="activeChange.name === '凝固' ? 'lab-amber' : 'lab-muted'">凝固（放热）</text>
          <text x="236" y="42" :class="activeChange.name === '升华' ? 'lab-amber' : 'lab-muted'">升华（吸热）</text>
          <text x="330" y="86" :class="activeChange.name === '凝华' ? 'lab-amber' : 'lab-muted'">凝华（放热）</text>
          <text x="250" y="112" :class="activeChange.name === '汽化' ? 'lab-amber' : 'lab-muted'">汽化（吸热）</text>
          <text x="376" y="112" :class="activeChange.name === '液化' ? 'lab-amber' : 'lab-muted'">液化（放热）</text>
        </g>
        <line x1="110" y1="178" x2="190" y2="178" class="lab-blue-stroke" marker-end="url(#p8l-blue)" />
        <line x1="450" y1="178" x2="530" y2="178" class="lab-green-stroke" marker-end="url(#p8l-green)" />
        <text x="320" y="218" text-anchor="middle" font-size="13" class="lab-amber">{{ activeChange.from }} → {{ activeChange.to }}：{{ activeChange.name }}（{{ activeChange.heat }}）</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'temperature'" class="sliders">
      <label>温度（℃）<input v-model.number="temp" type="range" min="-20" max="110" step="1" /></label>
    </div>
    <div v-else-if="mode === 'melting'" class="sliders">
      <label>加热时间 t（min）<input v-model.number="meltTime" type="range" min="0" max="12" step="0.1" /></label>
      <div class="picks">
        <button type="button" :class="{ on: meltKind === 'crystal' }" @click="meltKind = 'crystal'">晶体（海波）</button>
        <button type="button" :class="{ on: meltKind === 'noncrystal' }" @click="meltKind = 'noncrystal'">非晶体（石蜡）</button>
      </div>
    </div>
    <div v-else-if="mode === 'vaporization'" class="sliders">
      <label>加热时间 t（min）<input v-model.number="boilTime" type="range" min="0" max="10" step="0.1" /></label>
    </div>
    <div v-else-if="mode === 'sublimation'" class="picks">
      <button type="button" :class="{ on: subMode === 'heat' }" @click="subMode = 'heat'">热水加热（升华）</button>
      <button type="button" :class="{ on: subMode === 'cool' }" @click="subMode = 'cool'">冷水冷却（凝华）</button>
    </div>
    <div v-else class="sliders">
      <label>物态变化序号<input v-model.number="changeIdx" type="range" min="0" max="5" step="1" /></label>
    </div>
  </div>
</template>
