<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'life' | 'change' | 'lab'
const views: { key: View; label: string }[] = [
  { key: 'life', label: '生活材料' },
  { key: 'change', label: '物质变化' },
  { key: 'lab', label: '实验探究' }
]
const flows: Record<View, { heading: string; steps: string[]; detail: string; note: string }> = {
  life: {
    heading: '从天然原料到生活材料',
    steps: ['石英砂·纯碱·石灰石', '高温熔融反应', '玻璃制品'],
    detail: 'Na₂CO₃ + CaCO₃ + 2SiO₂ --高温--> Na₂CaSi₆O₁₄ + 2CO₂↑（玻璃主要反应示意）',
    note: '钢铁、塑料、合成纤维、药物与化肥的生产都离不开化学，化学让世界更绚丽。'
  },
  change: {
    heading: '识别物质的变化',
    steps: ['观察变化前后物质', '判断有无新物质生成', '物理变化 / 化学变化'],
    detail: '水结冰只是状态改变；铁生锈、纸张燃烧生成了新物质。',
    note: '化学变化常伴随发光、放热、变色、放出气体或生成沉淀，但判断依据只有一个：是否有新物质生成。'
  },
  lab: {
    heading: '以实验为基础的科学探究',
    steps: ['提出问题与猜想', '设计并实施实验', '分析证据得出结论'],
    detail: '取少量待测液于试管中，滴加试剂，观察现象并记录，再与猜想对照。',
    note: '化学是一门以实验为基础的科学，规范操作、如实记录和严谨推理缺一不可。'
  }
}

const view = ref<View>('life')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const stageIdx = computed(() => Math.min(2, Math.floor(p.value * 3)))
const info = computed(() => flows[view.value])
const flowOpacity = computed(() => [clamp01(p.value * 3), clamp01(p.value * 3 - 1), clamp01(p.value * 3 - 2)])

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function setView(v: View) {
  view.value = v
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'life'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">化学让世界更绚丽：物质、变化与实验</span>
      <span class="sub">切换视图并播放，观察从原料到产品的转化过程</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="setView(v.key)">
        {{ v.label }}
      </button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 380" role="img" aria-label="化学与生活材料、物质变化和实验探究流程交互动画">
      <rect x="0" y="0" width="660" height="380" fill="var(--jc9-bg)" />
      <defs>
        <marker id="jc9-intro-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" class="jc-arrow" />
        </marker>
      </defs>

      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.heading }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">
        阶段 {{ stageIdx + 1 }} / 3 · {{ views.find((v) => v.key === view)!.label }}
      </text>

      <rect x="14" y="70" width="632" height="196" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">过程推进（随播放逐段点亮）</text>

      <g v-for="(label, i) in info.steps" :key="label">
        <rect
          :x="34 + i * 204"
          y="116"
          width="176"
          height="94"
          rx="12"
          :class="stageIdx === i ? 'jc-fill-accent' : 'jc-chip'"
          :opacity="0.45 + 0.55 * flowOpacity[i]"
        />
        <text :x="122 + i * 204" y="150" text-anchor="middle" class="jc-title" font-size="11">
          {{ ['第一步', '第二步', '第三步'][i] }}
        </text>
        <text :x="122 + i * 204" y="176" text-anchor="middle" class="jc-txt" font-size="11.5">{{ label }}</text>
        <text :x="122 + i * 204" y="196" text-anchor="middle" class="jc-muted" font-size="9.5">
          {{ ['原料 / 起点', '条件 / 过程', '产物 / 结论'][i] }}
        </text>
        <line
          v-if="i < 2"
          :x1="214 + i * 204"
          y1="163"
          :x2="234 + i * 204"
          y2="163"
          class="jc-line-accent"
          marker-end="url(#jc9-intro-arrow)"
          :opacity="flowOpacity[i + 1]"
        />
      </g>

      <g v-if="view === 'life'">
        <path d="M84 248 L84 228 L108 214 L132 228 L132 248 Z" class="jc-fill-warn" />
        <text x="108" y="266" text-anchor="middle" class="jc-muted" font-size="9.5">矿石与砂</text>
        <rect :x="296" y="218" width="48" height="34" rx="6" class="jc-fire" :opacity="0.35 + 0.65 * p" />
        <text x="320" y="266" text-anchor="middle" class="jc-warn" font-size="9.5">高温反应</text>
        <rect :x="502" y="222" width="52" height="30" rx="4" class="jc-glass" :opacity="flowOpacity[2]" />
        <text x="528" y="266" text-anchor="middle" class="jc-accent" font-size="9.5">玻璃制品</text>
      </g>
      <g v-else-if="view === 'change'">
        <circle cx="108" cy="238" :r="6 + 8 * p" class="jc-fill-accent" :opacity="0.5 + 0.5 * (1 - p)" />
        <text x="108" y="266" text-anchor="middle" class="jc-muted" font-size="9.5">状态改变</text>
        <circle cx="320" cy="236" :r="5 + 9 * p" class="jc-fill-bad" :opacity="0.4 + 0.6 * p" />
        <text x="320" y="266" text-anchor="middle" class="jc-bad" font-size="9.5">新物质生成</text>
        <path d="M510 248 Q528 218 546 248 Z" class="jc-fill-good" :opacity="flowOpacity[2]" />
        <text x="528" y="266" text-anchor="middle" class="jc-good" font-size="9.5">本质判据</text>
      </g>
      <g v-else>
        <circle cx="108" cy="236" r="12" class="jc-fill-accent" />
        <circle cx="320" cy="236" :r="12 * flowOpacity[1]" class="jc-fill-warn" />
        <rect x="498" y="222" width="60" height="30" rx="6" class="jc-fill-good" :opacity="flowOpacity[2]" />
        <text x="528" y="266" text-anchor="middle" class="jc-good" font-size="9.5">证据与结论</text>
      </g>

      <rect x="14" y="278" width="632" height="88" rx="12" class="jc-panel" />
      <text x="28" y="302" class="jc-accent" font-size="11.5">化学语言与判读</text>
      <text x="28" y="326" class="jc-txt" font-size="11.5">{{ info.detail }}</text>
      <text x="28" y="350" class="jc-muted" font-size="10.5">{{ info.note }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ views.find((v) => v.key === view)!.label }} · {{ info.steps[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>核心认识：</b><span>化学研究物质的组成、结构、性质以及变化规律；有新物质生成的变化是化学变化。</span></div>
    <div class="callout">{{ info.note }}</div>
  </div>
</template>
