<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type TreatKey = 'warm' | 'moist' | 'clean'

const timeline = [
  { name: '鼻腔', tip: '鼻毛阻挡灰尘，鼻黏膜分泌黏液粘住灰尘和病菌，黏膜内毛细血管使吸入空气变得温暖。' },
  { name: '咽、喉', tip: '空气依次经过鼻→咽→喉；咽是食物和空气的共同通道，吞咽时会厌软骨盖住喉口，防止食物进入气管。' },
  { name: '气管、支气管', tip: '气管壁有软骨作支架，保证气流畅通；腺细胞分泌黏液，纤毛向咽喉方向摆动，把尘粒和病菌推向咽部形成痰。' },
  { name: '吸气', tip: '肋间肌和膈肌收缩 → 胸廓扩大 → 肺扩张 → 肺内气压低于外界大气压 → 外界气体被吸入肺。' },
  { name: '呼气', tip: '肋间肌和膈肌舒张 → 胸廓缩小 → 肺回缩 → 肺内气压高于外界大气压 → 肺内气体排出体外。' },
  { name: '能力有限', tip: '呼吸道能使到达肺部的空气温暖、湿润、清洁，但处理能力是有限的；沙尘、病菌仍可能进入肺，应戴口罩、保持空气清新，不随地吐痰。' }
]
const treats: { key: TreatKey; name: string; part: string; tip: string }[] = [
  { key: 'warm', name: '温暖', part: '鼻黏膜毛细血管', tip: '丰富的毛细血管散发热量，使冷空气升温，减少对肺的刺激。' },
  { key: 'moist', name: '湿润', part: '鼻黏膜与气管黏液', tip: '黏膜分泌黏液，使干燥空气变得湿润，并能粘住灰尘和病菌。' },
  { key: 'clean', name: '清洁', part: '鼻毛与气管纤毛', tip: '鼻毛阻挡大颗粒，黏液和纤毛摆动清除尘粒与病菌，形成痰。' }
]

const treat = ref<TreatKey>('clean')
const playing = ref(false)
const progress = ref(0)
const elapsed = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 1900
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const curTreat = computed(() => treats.find((t) => t.key === treat.value)!)
const inhaling = computed(() => step.value === 3 || (step.value !== 4 && Math.sin(elapsed.value * 2) >= 0))
const amp = computed(() => {
  if (step.value === 3) return phase.value
  if (step.value === 4) return 1 - phase.value
  return 0.5 + 0.5 * Math.sin(elapsed.value * 2)
})
const diaphragmY = computed(() => 232 + amp.value * 26)
const lungRy = computed(() => 52 + amp.value * 14)
const airDots = computed(() =>
  [0, 1, 2, 3, 4, 5].map((i) => {
    const raw = (elapsed.value * 0.42 + i / 6) % 1
    const f = inhaling.value ? raw : 1 - raw
    return { x: 128 + (i % 2 === 0 ? -6 : 6) + Math.sin(f * Math.PI * 2 + i) * 4, y: 78 + f * 186 }
  })
)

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
  const scaled = scalePlaybackDelta(dt, playbackSpeed.value)
  progress.value += scaled / STEP_MS
  elapsed.value += scaled / 1000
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
function jump(i: number) {
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  elapsed.value = 0
  treat.value = 'clean'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">呼吸道对空气的处理</span>
      <span class="sub">鼻、咽、喉、气管与支气管处理空气，吸气和呼气的呼吸运动</span>
    </div>

    <div class="picks">
      <button :class="{ on: step === 0 }" @click="jump(0)">鼻腔</button>
      <button :class="{ on: step === 1 }" @click="jump(1)">咽与喉</button>
      <button :class="{ on: step === 2 }" @click="jump(2)">气管与支气管</button>
      <button :class="{ on: step === 3 || step === 4 }" @click="jump(3)">胸廓与肺</button>
    </div>
    <div class="picks">
      <button :class="{ on: step === 3 }" @click="jump(3)">吸气</button>
      <button :class="{ on: step === 4 }" @click="jump(4)">呼气</button>
    </div>
    <div class="picks">
      <button v-for="t in treats" :key="t.key" :class="{ on: treat === t.key }" @click="treat = t.key">
        空气处理：{{ t.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="呼吸道温暖湿润清洁空气与吸气呼气时膈肌胸廓变化示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">呼吸系统 = 呼吸道 + 肺｜当前：{{ current.name }}（{{ inhaling ? '吸气' : '呼气' }}状态）</text>

      <!-- 左：呼吸道 -->
      <rect x="12" y="32" width="300" height="284" rx="12" class="panel" />
      <text x="26" y="52" class="acc" font-size="11.5">呼吸道：气体进出肺的通道</text>
      <path d="M52 134 Q50 70 100 60 Q146 56 152 92 Q158 120 140 132 L140 256" class="head-outline" />
      <path d="M62 120 Q74 80 112 78 Q136 78 136 102 Q132 124 116 128 Z" class="nasal" :class="{ on: step === 0 }" />
      <g v-if="treat === 'clean'">
        <line v-for="i in 5" :key="i" :x1="68 + i * 12" :y1="114 - i * 2" :x2="74 + i * 12" :y2="102 - i * 2" class="hair" />
      </g>
      <g v-else-if="treat === 'moist'">
        <path d="M68 118 Q92 106 128 116" class="mucus" />
      </g>
      <g v-else>
        <circle v-for="i in 5" :key="i" :cx="72 + i * 12" :cy="108 - i * 2" r="3" class="capillary" />
      </g>
      <rect x="116" y="128" width="24" height="64" rx="6" class="pharynx" :class="{ on: step === 1 }" />
      <path d="M116 178 Q136 164 146 182" class="epiglottis" :class="{ on: step === 1 }" />
      <rect x="116" y="192" width="24" height="16" rx="5" class="larynx" :class="{ on: step === 1 }" />
      <rect x="114" y="208" width="28" height="68" rx="6" class="trachea" :class="{ on: step === 2 }" />
      <g v-for="i in 5" :key="i">
        <line x1="113" :y1="216 + i * 13" x2="143" :y2="216 + i * 13" class="ring" />
      </g>
      <path d="M128 276 L100 296 M128 276 L156 296" class="bronchi" :class="{ on: step === 2 }" />
      <circle v-for="(d, i) in airDots" :key="i" :cx="d.x" :cy="d.y" r="3.5" class="air-dot" />
      <text x="172" y="100" class="t" font-size="9.5">鼻腔：鼻毛·黏液·毛细血管</text>
      <text x="172" y="176" class="t" font-size="9.5">咽 / 会厌软骨 / 喉</text>
      <text x="172" y="244" class="t" font-size="9.5">气管：软骨支架·纤毛</text>
      <text x="172" y="296" class="muted" font-size="9.5">能使空气温暖、湿润、清洁</text>
      <text x="172" y="310" class="acc" font-size="9.5">但处理能力有限 → 戴口罩、不随地吐痰</text>

      <!-- 右：呼吸运动 -->
      <rect x="322" y="32" width="326" height="284" rx="12" class="panel" />
      <text x="338" y="52" class="acc" font-size="11.5">呼吸运动：{{ inhaling ? '吸气（膈肌收缩下降）' : '呼气（膈肌舒张上升）' }}</text>
      <path d="M370 84 Q485 66 600 84 L600 238 Q485 254 370 238 Z" class="thorax" />
      <g v-for="i in 4" :key="i">
        <path :d="`M378 ${100 + i * 34} Q485 ${90 + i * 34} 592 ${100 + i * 34}`" class="rib" />
      </g>
      <ellipse cx="432" cy="162" :ry="lungRy" rx="42" class="lung" />
      <ellipse cx="538" cy="162" :ry="lungRy" rx="42" class="lung" />
      <path d="M485 88 L485 140 M485 140 L432 148 M485 140 L538 148" class="trachea-in" />
      <path :d="`M368 ${diaphragmY} Q485 ${diaphragmY + 28} 602 ${diaphragmY}`" class="diaphragm" />
      <text x="485" :y="diaphragmY + 44" text-anchor="middle" class="acc" font-size="10">
        {{ inhaling ? '膈肌收缩 · 胸廓扩大 · 肺内气压低于外界' : '膈肌舒张 · 胸廓缩小 · 肺内气压高于外界' }}
      </text>
      <g v-if="inhaling" class="flow">
        <line x1="485" y1="70" x2="485" y2="112" />
        <polygon points="479,106 491,106 485,118" />
      </g>
      <g v-else class="flow">
        <line x1="485" y1="112" x2="485" y2="70" />
        <polygon points="479,76 491,76 485,64" />
      </g>
      <text x="338" y="304" class="muted" font-size="9.5">肺与外界的气体交换（肺通气）由呼吸运动实现</text>

      <!-- 底部时间轴 -->
      <rect x="12" y="326" width="636" height="82" rx="12" class="panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="22 + i * 103" y="334" width="97" height="24" rx="7" class="chip-bg" :class="{ on: step === i }" />
        <text :x="70 + i * 103" y="350" text-anchor="middle" :class="step === i ? 'acc' : 't'" font-size="9.5">{{ i + 1 }}. {{ t.name }}</text>
      </g>
      <text x="26" y="378" class="t" font-size="10">{{ current.tip.slice(0, 56) }}</text>
      <text x="26" y="396" class="muted" font-size="9.5">{{ current.tip.slice(56) }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="ctrl primary" @click="togglePlay">{{ playing ? '暂停' : '播放吸气与呼气' }}</button>
      <button class="ctrl" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">第 {{ step + 1 }} / {{ total }} 阶段 · {{ current.name }}｜{{ curTreat.name }}：{{ curTreat.part }}</span>
    </div>

    <div class="row">
      <b>空气处理 · {{ curTreat.name }}：</b>{{ curTreat.tip }}
      <span class="readout">{{ current.name }} · {{ inhaling ? '吸气' : '呼气' }}</span>
    </div>
  </div>
</template>

<style scoped>
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.ctrl { background: var(--jb2-bg); border: 1px solid var(--jb2-border); color: var(--jb2-text); border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.ctrl.primary { background: var(--jb2-accent-strong); border-color: var(--jb2-accent-strong); color: var(--jb2-white); font-weight: 700; }
.readout { font-size: 11.5px; color: var(--jb2-muted); }
.bg { fill: var(--jb2-bg); }
.panel { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.t { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.acc { fill: var(--jb2-title); font-weight: 700; }
.step-chip { cursor: pointer; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.head-outline { fill: none; stroke: var(--jb2-border); stroke-width: 2; }
.nasal { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.nasal.on, .pharynx.on, .larynx.on, .trachea.on, .bronchi.on { fill: var(--jb2-on); stroke: var(--jb2-amber); stroke-width: 2.4; }
.hair { stroke: var(--jb2-amber); stroke-width: 1.6; stroke-linecap: round; }
.mucus { fill: none; stroke: var(--jb2-water); stroke-width: 3; stroke-linecap: round; }
.capillary { fill: var(--jb2-rose); }
.pharynx, .larynx, .trachea { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.epiglottis { fill: none; stroke: var(--jb2-green); stroke-width: 3; stroke-linecap: round; }
.ring { stroke: var(--jb2-cyan); stroke-width: 2; }
.bronchi { fill: none; stroke: var(--jb2-border); stroke-width: 8; stroke-linecap: round; }
.air-dot { fill: var(--jb2-accent); }
.thorax { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.6; }
.rib { fill: none; stroke: var(--jb2-border); stroke-width: 2; }
.lung { fill: var(--jb2-organ); stroke: var(--jb2-organ-stroke); stroke-width: 2; opacity: 0.88; }
.trachea-in { fill: none; stroke: var(--jb2-cyan); stroke-width: 6; stroke-linecap: round; }
.diaphragm { fill: none; stroke: var(--jb2-rose); stroke-width: 4; stroke-linecap: round; }
.flow line { stroke: var(--jb2-accent); stroke-width: 3; }
.flow polygon { fill: var(--jb2-accent); }
</style>
