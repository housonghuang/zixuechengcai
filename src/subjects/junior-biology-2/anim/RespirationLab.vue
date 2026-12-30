<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CondKey = 'warm' | 'moist' | 'oxygen'

const factors: { key: CondKey; on: string; off: string }[] = [
  { key: 'warm', on: '温暖（酶活性较高）', off: '低温（抑制呼吸）' },
  { key: 'moist', on: '一定水分', off: '干燥（抑制呼吸）' },
  { key: 'oxygen', on: '氧气充足', off: '低氧（抑制呼吸）' }
]
const stages = [
  { name: '原料进入细胞', hint: '有机物 + O₂', tip: '细胞利用氧，将有机物（如淀粉、葡萄糖）分解；氧气由气孔或呼吸系统进入。' },
  { name: '线粒体分解', hint: '主要在线粒体中进行', tip: '线粒体是呼吸作用的主要场所，有机物在氧的参与下被逐步分解。' },
  { name: '产物与能量', hint: 'CO₂ + 水 + 能量', tip: '产生二氧化碳和水，并释放能量，供植物吸收无机盐、生长等生命活动利用，一部分以热散失。' }
]

const conds = ref<Record<CondKey, boolean>>({ warm: true, moist: true, oxygen: true })
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 2000
const total = stages.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => stages[step.value])
const score = computed(() => factors.filter((f) => conds.value[f.key]).length)
const intensity = computed(() => 0.15 + (score.value / 3) * 0.85)
const rateText = computed(() => (score.value === 3 ? '强' : score.value === 2 ? '中等' : score.value === 1 ? '弱' : '很弱'))
const o2Flow = computed(() => (conds.value.oxygen ? intensity.value : 0.12))
const energyOn = computed(() => progress.value >= 1.6 && intensity.value > 0.35)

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
  if (progress.value >= total) progress.value -= total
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
function toggleCond(key: CondKey) {
  conds.value[key] = !conds.value[key]
}
function jump(i: number) {
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  conds.value = { warm: true, moist: true, oxygen: true }
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">呼吸作用：分解有机物释放能量</span>
      <span class="sub">切换温度、水分与氧气条件看呼吸强弱，播放有机物在线粒体中分解供能</span>
    </div>

    <div class="picks">
      <button v-for="f in factors" :key="f.key" type="button" :class="{ on: conds[f.key] }" @click="toggleCond(f.key)">
        {{ conds[f.key] ? '✓ ' : '✗ ' }}{{ conds[f.key] ? f.on : f.off }}
      </button>
    </div>
    <div class="picks">
      <button v-for="(s, i) in stages" :key="s.name" type="button" :class="{ on: step === i }" @click="jump(i)">
        {{ i + 1 }}. {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="呼吸作用有机物加氧气在线粒体中分解生成二氧化碳、水和能量示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="res-arrow-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
        <marker id="res-arrow-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-oxygen)" />
        </marker>
        <marker id="res-arrow-y" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-co2)" />
        </marker>
      </defs>

      <!-- 左：线粒体与反应 -->
      <rect x="14" y="14" width="384" height="290" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">线粒体中的呼吸作用</text>
      <text x="386" y="36" text-anchor="end" class="title-txt" font-size="10">当前阶段：{{ current.name }}</text>

      <!-- 有机物 + O₂ 进入 -->
      <rect x="30" y="82" width="86" height="32" rx="8" class="organic" />
      <text x="73" y="102" text-anchor="middle" class="txt" font-size="10.5">有机物</text>
      <rect x="30" y="130" width="86" height="32" rx="8" class="oxygen" />
      <text x="73" y="150" text-anchor="middle" class="txt" font-size="10.5">O₂</text>
      <line x1="116" y1="98" x2="168" y2="136" class="in-a" :opacity="Math.max(0.3, intensity)"
        marker-end="url(#res-arrow-a)" />
      <line x1="116" y1="146" x2="168" y2="156" class="in-b" :opacity="o2Flow"
        marker-end="url(#res-arrow-b)" />

      <!-- 线粒体 -->
      <ellipse cx="238" cy="164" rx="72" ry="48" class="mito" />
      <path d="M184 164 Q198 136 214 164 T244 164 T274 164 T296 164" class="cristae" />
      <text x="238" y="196" text-anchor="middle" class="txt" font-size="10.5">线粒体（主要场所）</text>
      <g v-if="step >= 1">
        <circle cx="216" cy="150" r="4" class="spark" :opacity="intensity" />
        <circle cx="238" cy="144" r="5" class="spark" :opacity="intensity" />
        <circle cx="260" cy="152" r="4" class="spark" :opacity="intensity" />
      </g>

      <!-- 产物 -->
      <line x1="306" y1="146" x2="344" y2="116" class="out-y" :opacity="Math.max(0.3, o2Flow)"
        marker-end="url(#res-arrow-y)" />
      <rect x="316" y="76" width="70" height="30" rx="8" class="product" />
      <text x="351" y="95" text-anchor="middle" class="txt" font-size="10">CO₂</text>
      <line x1="306" y1="174" x2="344" y2="192" class="out-b" :opacity="Math.max(0.3, o2Flow)"
        marker-end="url(#res-arrow-b)" />
      <rect x="316" y="192" width="70" height="30" rx="8" class="product" />
      <text x="351" y="211" text-anchor="middle" class="txt" font-size="10">水</text>

      <!-- 能量释放 -->
      <g :opacity="energyOn ? intensity : 0.2">
        <line x1="238" y1="212" x2="238" y2="242" class="energy-line" />
        <path d="M238 246 l-9 16 h8 l-4 16 l16 -20 h-8 l5 -12 Z" class="energy-bolt" />
        <text x="238" y="292" text-anchor="middle" class="accent" font-size="11">能量 → 供生命活动利用</text>
      </g>

      <!-- 右上：反应式与强度 -->
      <rect x="410" y="14" width="236" height="140" rx="12" class="panel" />
      <text x="424" y="36" class="accent" font-size="13">反应式与强度</text>
      <text x="424" y="62" class="txt" font-size="11">有机物 + O₂</text>
      <line x1="424" y1="74" x2="630" y2="74" class="line" />
      <text x="527" y="71" text-anchor="middle" class="muted" font-size="9">线粒体</text>
      <text x="424" y="96" class="txt" font-size="11">CO₂ + 水 + 能量</text>
      <text x="424" y="126" class="muted" font-size="9.5">呼吸作用强度：{{ rateText }}</text>
      <rect x="424" y="134" width="204" height="10" rx="5" class="bar-bg" />
      <rect x="424" y="134" :width="204 * intensity" height="10" rx="5" class="bar-fill" />

      <!-- 右下：条件与生产应用 -->
      <rect x="410" y="164" width="236" height="140" rx="12" class="panel" />
      <text x="424" y="186" class="accent" font-size="13">条件与应用</text>
      <g v-for="(f, i) in factors" :key="f.key">
        <circle :cx="430" :cy="206 + i * 22" r="4" :fill="conds[f.key] ? 'var(--jb2-green)' : 'var(--jb2-rose)'" />
        <text x="442" :y="210 + i * 22" class="txt" font-size="10">
          {{ f.key === 'warm' ? '温度' : f.key === 'moist' ? '水分' : '氧气' }}：{{ conds[f.key] ? f.on : f.off }}
        </text>
      </g>
      <text x="424" y="284" class="accent" font-size="9.5">
        {{ score >= 2 ? '松土、排涝可促进根部呼吸' : '低温、干燥、低氧利于种子果蔬储藏' }}
      </text>

      <!-- 底部阶段条 -->
      <rect x="14" y="314" width="632" height="94" rx="12" class="panel" />
      <g v-for="(s, i) in stages" :key="s.name" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 205" y="324" width="196" height="42" rx="9" class="chip" :class="{ on: step === i }" />
        <text :x="126 + i * 205" y="341" text-anchor="middle" :class="step === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s.name }}
        </text>
        <text :x="126 + i * 205" y="357" text-anchor="middle" class="muted" font-size="8.8">{{ s.hint }}</text>
      </g>
      <text x="28" y="391" class="accent" font-size="10.5">{{ current.tip }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放分解供能' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段 {{ step + 1 }} / {{ total }} · 呼吸强度：{{ rateText }}</span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>
        有机物 + O₂ → CO₂ + 水 + 能量，主要在线粒体中进行；当前呼吸强度{{ rateText }}。
        呼吸作用与光合作用相互依存：光合作用制造有机物储存能量，呼吸作用分解有机物释放能量。
      </span>
    </div>
    <div class="note">注意：呼吸作用白天、夜晚都进行；农田松土与及时排涝促进根呼吸，粮食晒干、低温冷藏、充氮低氧可抑制呼吸减少有机物消耗。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.organic { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.4; }
.oxygen { fill: var(--jb2-panel); stroke: var(--jb2-oxygen); stroke-width: 1.4; }
.product { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.mito { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 2; opacity: 0.85; }
.cristae { fill: none; stroke: var(--jb2-organ); stroke-width: 2; stroke-linecap: round; }
.spark { fill: var(--jb2-amber); }
.in-a { stroke: var(--jb2-amber); stroke-width: 2.4; }
.in-b { stroke: var(--jb2-oxygen); stroke-width: 2.4; }
.out-y { stroke: var(--jb2-co2); stroke-width: 2.4; }
.out-b { stroke: var(--jb2-oxygen); stroke-width: 2.4; }
.energy-line { stroke: var(--jb2-amber); stroke-width: 2.4; }
.energy-bolt { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 1; }
.line { stroke: var(--jb2-border); stroke-width: 1.4; }
.bar-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.bar-fill { fill: var(--jb2-amber); }
.chip { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.chip.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
