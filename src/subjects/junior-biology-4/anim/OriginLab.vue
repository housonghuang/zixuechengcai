<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type PhaseKey = 'atmosphere' | 'spark' | 'ocean' | 'hypothesis'
type ViewKey = 'apparatus' | 'gas' | 'chain'

const phases: { key: PhaseKey; label: string; note: string }[] = [
  { key: 'atmosphere', label: '原始大气', note: '火山活动形成原始大气，含水蒸气、氢气、氨、甲烷、二氧化碳、硫化氢等，没有氧气。' },
  { key: 'spark', label: '雷电合成', note: '米勒模拟原始大气与雷电，火花放电使无机小分子合成了氨基酸等有机小分子。' },
  { key: 'ocean', label: '原始海洋', note: '有机小分子随降雨汇入原始海洋，原始海洋是生命诞生的摇篮。' },
  { key: 'hypothesis', label: '化学进化假说', note: '由有机大分子到原始生命的过程尚无直接实验证实，化学进化属于科学假说。' }
]
const views: { key: ViewKey; label: string }[] = [
  { key: 'apparatus', label: '米勒实验装置' },
  { key: 'gas', label: '原始大气成分' },
  { key: 'chain', label: '化学进化四步' }
]
const chain = [
  { name: '无机小分子', tag: '米勒实验支持' },
  { name: '有机小分子', tag: '米勒实验支持' },
  { name: '有机大分子', tag: '科学假说' },
  { name: '原始生命', tag: '科学假说' }
]
const gases = ['H₂O 水蒸气', 'H₂ 氢气', 'NH₃ 氨', 'CH₄ 甲烷', 'CO₂ 二氧化碳', 'H₂S 硫化氢']

const phase = ref<PhaseKey>('atmosphere')
const view = ref<ViewKey>('apparatus')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7600
let raf = 0
let last = 0

const phaseIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const currentPhase = computed(() => phases[phaseIdx.value])
const sparkOn = computed(() =>
  phaseIdx.value === 1 || view.value === 'apparatus'
    ? 0.35 + 0.65 * Math.abs(Math.sin(progress.value * Math.PI * 10))
    : 0
)
const moleculeCount = computed(() => Math.round(2 + progress.value * 7))

type Pt = [number, number]
const loopPath: Pt[] = [
  [96, 232], [140, 232], [140, 146], [205, 146], [300, 146], [384, 146], [384, 210], [366, 226]
]
function pointOn(points: Pt[], t: number): Pt {
  const u = ((t % 1) + 1) % 1
  const seg = u * (points.length - 1)
  const i = Math.min(points.length - 2, Math.floor(seg))
  const f = seg - i
  return [
    points[i][0] + (points[i + 1][0] - points[i][0]) * f,
    points[i][1] + (points[i + 1][1] - points[i][1]) * f
  ]
}
const particles = computed(() =>
  Array.from({ length: 6 }, (_, i) => {
    const p = pointOn(loopPath, progress.value * 2 + i / 6)
    return { x: p[0], y: p[1], organic: i < Math.floor(progress.value * 4) }
  })
)
const drops = computed(() =>
  [0, 0.33, 0.66].map((off) => ({
    y: 156 + (((progress.value * 3 + off) % 1) * 74)
  }))
)
const gasY = computed(() => -18 + Math.sin(progress.value * Math.PI * 2) * 4)
const rightLines = computed(() => {
  if (view.value === 'gas') {
    return ['原始大气主要成分：', ...gases.slice(0, 4), '还有 CO₂、H₂S 等', '关键：没有氧气 O₂']
  }
  if (view.value === 'chain') {
    return ['化学进化大致过程：', '无机小分子→有机小分子', '→有机大分子→原始生命', '前两步有实验依据', '后两步属于科学假说', '原始海洋是生命摇篮']
  }
  return ['米勒实验装置对应：', '① 烧瓶：模拟原始海洋', '② 混合气体：模拟原始大气', '③ 火花放电：模拟雷电', '④ 冷凝收集：检验产物', '结果：检出氨基酸等']
})
const takeaway = computed(() => currentPhase.value.note)
function wrap(text: string, max = 16): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 4)
}
const takeawayLines = computed(() => wrap(takeaway.value))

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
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
function pickPhase(i: number) {
  progress.value = (i + 0.02) / 4
  phase.value = phases[i].key
}
function reset() {
  playing.value = false
  stopRaf()
  phase.value = 'atmosphere'
  view.value = 'apparatus'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">地球上生命的起源：原始大气与米勒实验</span>
      <span class="sub">播放化学进化过程，切换实验装置、大气成分与假说步骤</span>
    </div>

    <div class="picks">
      <button v-for="(p, i) in phases" :key="p.key" type="button" :class="{ on: phaseIdx === i }" @click="pickPhase(i)">
        {{ p.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="原始大气成分、米勒实验装置与化学进化假说交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="origin-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">{{ views.find((v) => v.key === view)!.label }}</text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">{{ currentPhase.label }}</text>

      <!-- 米勒实验装置 -->
      <g v-if="view === 'apparatus'">
        <path d="M96 216 L96 200 L140 200 L140 146" class="tube" />
        <rect x="140" y="90" width="130" height="112" rx="16" class="chamber" />
        <text x="205" y="82" text-anchor="middle" class="amber" font-size="9.5">火花放电（模拟雷电）</text>
        <text x="205" y="114" text-anchor="middle" class="txt" font-size="9.5">CH₄ · NH₃ · H₂ · H₂O</text>
        <text x="205" y="186" text-anchor="middle" class="rose" font-size="9.5">原始大气：没有 O₂</text>
        <line x1="170" y1="128" x2="170" y2="162" class="electrode" />
        <line x1="240" y1="128" x2="240" y2="162" class="electrode" />
        <path
          :d="`M176 145 L190 ${137 + Math.sin(progress * 24) * 5} L202 151 L216 ${138 - Math.cos(progress * 20) * 5} L234 145`"
          class="spark"
          :opacity="sparkOn"
        />
        <path d="M270 146 L300 146" class="tube" />
        <rect x="300" y="104" width="84" height="84" rx="10" class="condenser" />
        <path d="M312 120 Q324 130 312 140 Q324 150 312 160 Q324 170 312 176" class="coil" />
        <path d="M330 120 Q342 130 330 140 Q342 150 330 160 Q342 170 330 176" class="coil" />
        <text x="342" y="96" text-anchor="middle" class="cyan" font-size="9.5">冷凝（模拟降雨）</text>
        <path d="M384 146 L384 206 Q384 228 366 228 Q348 228 348 206" class="tube" />
        <ellipse cx="366" cy="224" rx="14" ry="5" class="organic-pool" />
        <text x="366" y="254" text-anchor="middle" class="green" font-size="9.5">有机小分子（氨基酸等）</text>
        <path d="M348 206 L310 206 L310 290 L120 290 L120 262" class="tube-back" marker-end="url(#origin-arrow)" />
        <text x="224" y="282" text-anchor="middle" class="muted" font-size="9">循环回流</text>
        <circle cx="96" cy="250" r="34" class="flask" />
        <path d="M64 254 Q96 244 128 254 A34 34 0 0 1 64 254 Z" class="sea" />
        <text x="96" y="206" text-anchor="middle" class="txt" font-size="9.5">模拟原始海洋（加热）</text>
        <path d="M84 298 Q90 286 96 298 Q102 286 108 298 Z" class="flame" />
        <circle v-for="(d, i) in particles" :key="i" :cx="d.x" :cy="d.y" r="4" :class="d.organic ? 'p-organic' : 'p-gas'" />
        <circle v-for="(d, i) in drops" :key="'d' + i" cx="342" :cy="d.y" r="3" class="drop" />
      </g>

      <!-- 原始大气成分 -->
      <g v-else-if="view === 'gas'">
        <path d="M44 250 Q110 190 168 250 Z" class="volcano" />
        <path d="M96 208 L106 208 L112 250 L90 250 Z" class="lava" />
        <g :transform="`translate(0 ${gasY})`">
          <text v-for="(g, i) in gases" :key="g" x="192" :y="96 + i * 30" class="txt" font-size="10.5">
            {{ i + 1 }}. {{ g }}
          </text>
        </g>
        <rect x="192" y="274" width="224" height="28" rx="8" class="warn-box" />
        <text x="304" y="293" text-anchor="middle" class="rose" font-size="10.5">原始大气中不含氧气（O₂）</text>
        <text x="44" y="278" text-anchor="middle" class="amber" font-size="9.5">火山喷发</text>
        <text x="44" y="294" text-anchor="middle" class="muted" font-size="9">提供气体与能量</text>
        <text x="304" y="70" text-anchor="middle" class="amber" font-size="9.5">能量来源：紫外线、雷电、火山爆发</text>
      </g>

      <!-- 化学进化四步 -->
      <g v-else>
        <g v-for="(c, i) in chain" :key="c.name">
          <rect
            :x="30 + i * 102"
            :y="148"
            width="90"
            height="78"
            rx="10"
            :class="phaseIdx === i ? 'step-on' : 'step-box'"
            :stroke-dasharray="i >= 2 ? '5 4' : ''"
          />
          <text :x="75 + i * 102" y="178" text-anchor="middle" :class="phaseIdx === i ? 'accent' : 'txt'" font-size="10">
            {{ c.name }}
          </text>
          <text :x="75 + i * 102" y="202" text-anchor="middle" class="muted" font-size="8.5">{{ c.tag }}</text>
          <path
            v-if="i < 3"
            :d="`M${122 + i * 102} 187 L${128 + i * 102} 187`"
            class="chain-arrow"
            marker-end="url(#origin-arrow)"
          />
        </g>
        <text x="225" y="104" text-anchor="middle" class="green" font-size="10.5">米勒实验：无机小分子 → 有机小分子</text>
        <text x="225" y="260" text-anchor="middle" class="rose" font-size="10">虚线步骤属于科学假说，尚未被直接证实</text>
        <path d="M30 282 L422 282" class="axis" />
        <text x="225" y="300" text-anchor="middle" class="water-txt" font-size="10">原始海洋是生命诞生的摇篮</text>
      </g>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">证据与要点</text>
      <text v-for="(line, i) in rightLines" :key="i" x="470" :y="62 + i * 20" :class="line.includes('没有氧气') ? 'rose' : 'txt'" font-size="9.6">
        {{ line }}
      </text>
      <rect x="468" y="228" width="166" height="74" rx="9" class="callout" />
      <text x="478" y="246" class="title-txt" font-size="10">{{ currentPhase.label }}</text>
      <text v-for="(line, i) in takeawayLines" :key="i" x="478" :y="262 + i * 13" class="txt" font-size="9">
        {{ line }}
      </text>

      <!-- 底部四步链 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">化学进化假说（点击步骤定位）</text>
      <g v-for="(c, i) in chain" :key="'b' + i" class="clickable" @click="pickPhase(i)">
        <rect :x="28 + i * 152" y="358" width="138" height="36" rx="8" :class="phaseIdx === i ? 'step-on' : 'step-box'" />
        <text :x="97 + i * 152" y="381" text-anchor="middle" :class="phaseIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ c.name }}
        </text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段：{{ currentPhase.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ takeaway }}</span></div>
    <div class="note">米勒实验只证明原始地球条件下无机小分子可合成氨基酸等有机小分子，不能直接证明生命的诞生；化学进化仍是科学假说。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.amber { fill: var(--jb4-amber); }
.rose { fill: var(--jb4-rose); }
.green { fill: var(--jb4-green); }
.cyan { fill: var(--jb4-cyan); }
.water-txt { fill: var(--jb4-water); }
.axis { stroke: var(--jb4-border); stroke-width: 1; stroke-dasharray: 5 4; }
.tube { fill: none; stroke: var(--jb4-accent); stroke-width: 3; }
.tube-back { fill: none; stroke: var(--jb4-muted); stroke-width: 2; stroke-dasharray: 5 4; }
.chamber { fill: var(--jb4-panel); stroke: var(--jb4-amber); stroke-width: 2; }
.electrode { stroke: var(--jb4-text); stroke-width: 3; stroke-linecap: round; }
.spark { fill: none; stroke: var(--jb4-amber); stroke-width: 2.4; stroke-linecap: round; }
.condenser { fill: var(--jb4-panel); stroke: var(--jb4-cyan); stroke-width: 2; }
.coil { fill: none; stroke: var(--jb4-cyan); stroke-width: 2; }
.organic-pool { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.5; }
.flask { fill: var(--jb4-panel); stroke: var(--jb4-accent); stroke-width: 2.2; }
.sea { fill: var(--jb4-water); fill-opacity: 0.7; }
.flame { fill: var(--jb4-amber); stroke: var(--jb4-rose); stroke-width: 1.2; }
.p-gas { fill: var(--jb4-amber); stroke: var(--jb4-panel); stroke-width: 1; }
.p-organic { fill: var(--jb4-green); stroke: var(--jb4-panel); stroke-width: 1; }
.drop { fill: var(--jb4-cyan); }
.volcano { fill: var(--jb4-soil); stroke: var(--jb4-border); stroke-width: 1.5; }
.lava { fill: var(--jb4-rose); }
.warn-box { fill: var(--jb4-bg); stroke: var(--jb4-rose); stroke-width: 1.4; }
.step-box { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.2; }
.step-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 2; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
