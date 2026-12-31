<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'newton-first' | 'balance' | 'friction' | 'motion-force-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'newton-first')
const headTitle = computed(() => props.title || '运动和力实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 牛顿第一定律 */
const surface = ref<'towel' | 'cotton' | 'wood' | 'smooth'>('cotton')
const surfaces = [
  { value: 'towel' as const, label: '毛巾' },
  { value: 'cotton' as const, label: '棉布' },
  { value: 'wood' as const, label: '木板' },
  { value: 'smooth' as const, label: '理想光滑' }
]
const roughMap = { towel: 0.75, cotton: 0.45, wood: 0.22, smooth: 0.03 }
const slideDist = computed(() => Math.min(360, 90 + (1 - roughMap[surface.value]) * 300))
const carX = computed(() => 90 + slideDist.value * (playing.value ? pingPong(t.value) : 1))

/* 二力平衡 */
const leftF = ref(6)
const rightF = ref(6)
const collinear = ref(true)
const netF = computed(() => (leftF.value === rightF.value ? 0 : Math.abs(leftF.value - rightF.value)))
const balanced = computed(() => netF.value === 0 && collinear.value)
const balanceX = computed(() => (playing.value ? 140 + 300 * pingPong(t.value) : balanced.value ? 300 : 300 + Math.min(140, netF.value * 18)))

/* 摩擦力 */
const normalN = ref(6)
const mu = ref(0.4)
const frictionN = computed(() => mu.value * normalN.value)
const blockX = computed(() => 110 + 260 * (playing.value ? pingPong(t.value) : 0.35))

/* 综合：测滑动摩擦力 */
const pullF = ref(2.4)
const fixedMu = ref(0.4)
const fixedN = 5
const fixedFmax = computed(() => fixedMu.value * fixedN)
const pullState = computed(() => {
  if (pullF.value < fixedFmax.value) return '静止（静摩擦与拉力平衡）'
  if (Math.abs(pullF.value - fixedFmax.value) < 0.05) return '匀速直线运动（拉力 = 滑动摩擦力）'
  return '加速运动（拉力 > 滑动摩擦力，弹簧测力计示数不等于摩擦力）'
})
const pullX = computed(() => 100 + 240 * (playing.value ? pingPong(t.value) : 0.35))

const readout = computed(() => {
  switch (mode.value) {
    case 'newton-first':
      return `${surface.value === 'towel' ? '毛巾' : surface.value === 'cotton' ? '棉布' : surface.value === 'wood' ? '木板' : '理想光滑面'}：小车滑行距离约 ${round(slideDist.value / 10, 1)} cm；水平面越光滑，阻力越小，小车滑行越远，推理：若不受阻力将做匀速直线运动`
    case 'balance':
      return `F左 = ${leftF.value} N，F右 = ${rightF.value} N，${collinear.value ? '两力共线' : '两力不共线'}：${balanced.value ? '平衡（同体、等大、反向、共线）' : '不平衡，物体运动状态改变'}`
    case 'friction':
      return `压力 N = ${normalN.value} N，接触面粗糙程度 μ = ${mu.value}：滑动摩擦力 f = ${round(frictionN.value, 2)} N；匀速拉动时弹簧测力计示数等于 f`
    default:
      return `拉力 F = ${pullF.value} N，最大静摩擦/滑动摩擦约 ${round(fixedFmax.value, 2)} N：${pullState.value}`
  }
})
</script>

<template>
  <div class="player p8b-lab motion-force-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bm-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bm-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bm-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bm-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察力与运动的关系</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'newton-first'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="牛顿第一定律斜面实验">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M40,70 L150,172 L590,172" fill="none" class="lab-axis" stroke-width="3" />
        <rect x="80" y="92" width="56" height="26" rx="7" class="lab-blue-fill" transform="rotate(38 80 92)" />
        <text x="205" y="60" font-size="12" class="lab-blue">同一小车从同一高度由静止滑下 → 到达水平面初速度相同</text>
        <rect x="150" y="174" width="440" height="16" rx="6" class="lab-panel-fill" stroke-width="2" />
        <g :transform="`translate(${carX} 0)`">
          <rect x="0" y="144" width="66" height="26" rx="8" class="lab-amber-fill" />
          <circle cx="15" cy="174" r="7" class="lab-panel-fill" stroke-width="2" />
          <circle cx="51" cy="174" r="7" class="lab-panel-fill" stroke-width="2" />
        </g>
        <line x1="150" y1="198" x2="560" y2="198" class="lab-green-stroke" stroke-dasharray="5 4" marker-end="url(#p8bm-green)" />
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">越光滑 → 阻力越小 → 滑行越远 → 推理：不受阻力将永远匀速直线运动</text>
      </svg>
    </div>

    <div v-else-if="mode === 'balance'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="二力平衡">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="3" />
        <g :transform="`translate(${balanceX - 300} 0)`">
          <rect x="250" y="112" width="120" height="52" rx="10" class="lab-blue-fill" opacity="0.85" />
          <text x="310" y="143" text-anchor="middle" font-size="12" fill="#0b1220">物体</text>
          <line x1="250" y1="138" :x2="250 - 28 - leftF * 9" y2="138" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bm-amber)" />
          <text :x="250 - 42 - leftF * 9" y="128" text-anchor="end" font-size="12" class="lab-amber">F左 {{ leftF }} N</text>
          <line x1="370" y1="138" :x2="388 + rightF * 9" y2="138" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bm-green)" />
          <text :x="396 + rightF * 9" y="128" font-size="12" class="lab-green">F右 {{ rightF }} N</text>
        </g>
        <text x="320" y="36" text-anchor="middle" font-size="13" :class="balanced ? 'lab-green' : 'lab-red'">{{ balanced ? '二力平衡：同体、等大、反向、共线' : '二力不平衡：运动状态将改变' }}</text>
        <text x="320" y="210" text-anchor="middle" font-size="12" class="lab-text">{{ collinear ? '两力作用在同一直线上' : '两力不共线，即使大小相等也不平衡' }}</text>
      </svg>
    </div>

    <div v-else-if="mode === 'friction'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="滑动摩擦力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="50" y="158" width="540" height="22" rx="6" class="lab-panel-fill" stroke-width="2" />
        <g :transform="`translate(${blockX} 0)`">
          <rect x="0" y="118" width="98" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="49" y="143" text-anchor="middle" font-size="12" fill="#0b1220">木块</text>
          <line x1="98" y1="132" x2="152" y2="132" class="lab-muted" stroke-width="2" />
          <rect x="152" y="106" width="64" height="30" rx="8" class="lab-amber-fill" opacity="0.85" />
          <text x="184" y="126" text-anchor="middle" font-size="11" fill="#0b1220">{{ round(frictionN, 2) }} N</text>
        </g>
        <line x1="54" y1="184" x2="566" y2="184" class="lab-amber-stroke" stroke-dasharray="4 4" />
        <text x="320" y="48" text-anchor="middle" font-size="13" class="lab-amber">水平匀速拉动木块：拉力与滑动摩擦力二力平衡，读数 = f</text>
        <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-text">滑动摩擦力与压力大小、接触面粗糙程度有关，与接触面积、速度无关</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="测量滑动摩擦力">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="50" y="160" width="540" height="22" rx="6" class="lab-panel-fill" stroke-width="2" />
        <g :transform="`translate(${pullX} 0)`">
          <rect x="0" y="120" width="110" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="55" y="145" text-anchor="middle" font-size="12" fill="#0b1220">木块 5 N</text>
          <line x1="110" y1="132" x2="180" y2="132" class="lab-muted" stroke-width="2" />
          <rect x="180" y="106" width="74" height="32" rx="8" class="lab-amber-fill" opacity="0.85" />
          <text x="217" y="127" text-anchor="middle" font-size="11" fill="#0b1220">F = {{ pullF }} N</text>
        </g>
        <text x="320" y="46" text-anchor="middle" font-size="13" class="lab-text">用弹簧测力计水平拉木块，研究拉力与滑动摩擦力的关系</text>
        <text x="320" y="78" text-anchor="middle" font-size="12" :class="Math.abs(pullF - fixedFmax) < 0.05 ? 'lab-green' : 'lab-amber'">{{ pullState }}</text>
        <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">改进：固定测力计、拉动下方木板，测力计示数稳定，不需匀速拉动</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'newton-first'" class="sliders">
      <div class="picks">
        <button v-for="s in surfaces" :key="s.value" type="button" :class="{ on: surface === s.value }" @click="surface = s.value">
          {{ s.label }}
        </button>
      </div>
    </div>
    <div v-else-if="mode === 'balance'" class="sliders">
      <label>向左的力 F左（N）<input v-model.number="leftF" type="range" min="1" max="12" step="0.5" /></label>
      <label>向右的力 F右（N）<input v-model.number="rightF" type="range" min="1" max="12" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: collinear }" @click="collinear = true">两力共线</button>
        <button type="button" :class="{ on: !collinear }" @click="collinear = false">两力不共线</button>
      </div>
    </div>
    <div v-else-if="mode === 'friction'" class="sliders">
      <label>压力 N（N）<input v-model.number="normalN" type="range" min="1" max="12" step="1" /></label>
      <label>粗糙程度 μ<input v-model.number="mu" type="range" min="0.1" max="0.8" step="0.05" /></label>
    </div>
    <div v-else class="sliders">
      <label>拉力 F（N）<input v-model.number="pullF" type="range" min="0.5" max="8" step="0.1" /></label>
      <label>接触面粗糙程度 μ<input v-model.number="fixedMu" type="range" min="0.2" max="0.7" step="0.05" /></label>
    </div>
  </div>
</template>
